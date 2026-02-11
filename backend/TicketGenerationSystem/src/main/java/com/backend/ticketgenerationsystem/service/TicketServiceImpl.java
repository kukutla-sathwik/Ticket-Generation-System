package com.backend.ticketgenerationsystem.service;
import com.backend.ticketgenerationsystem.dto.request.*;
import com.backend.ticketgenerationsystem.dto.response.*;
import com.backend.ticketgenerationsystem.exception.BadRequestException;
import com.backend.ticketgenerationsystem.entity.*;
import com.backend.ticketgenerationsystem.exception.ForbiddenException;
import com.backend.ticketgenerationsystem.exception.NotFoundException;
import com.backend.ticketgenerationsystem.mapper.TicketMapper;
import com.backend.ticketgenerationsystem.repository.*;
import com.backend.ticketgenerationsystem.specification.TicketSpecifications;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final TicketMapper ticketMapper;
    private final LabelMasterRepository labelMasterRepository;
    private final StatusMasterRepository statusMasterRepository;
    private final UserRepository userRepository;
    private final TicketAttachmentRepository ticketAttachmentRepository;
    private final TicketStatusHistoryRepository ticketStatusHistoryRepository;
    private final TicketCommentRepository ticketCommentRepository;



    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of("createdAt", "updatedAt", "title");

    @Override
    public PageResponse<TicketListItemResponseDto> getTickets(TicketFilterRequest filter, int page, int size) {

        String sortBy = (filter.getSortBy() == null || filter.getSortBy().isBlank())
                ? "createdAt"
                : filter.getSortBy();

        if (!ALLOWED_SORT_FIELDS.contains(sortBy)) {
            sortBy = "createdAt";
        }

        String sortDir = (filter.getSortDir() == null || filter.getSortDir().isBlank())
                ? "desc"
                : filter.getSortDir();

        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Ticket> ticketPage = ticketRepository.findAll(
                TicketSpecifications.withFilters(filter),
                pageable
        );

        List<TicketListItemResponseDto> content = ticketPage.getContent()
                .stream()
                .map(ticketMapper::toListItemDto)
                .toList();

        return PageResponse.<TicketListItemResponseDto>builder()
                .items(content)
                .page(ticketPage.getNumber() + 1)
                .pageSize(ticketPage.getSize())
                .total(ticketPage.getTotalElements())
                .build();

    }

    @Override
    public TicketCreatedResponseDto createTicket(CreateTicketRequestDto request) {


        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        User createdBy = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new BadRequestException("User not found"));


        if (createdBy.getRole() != UserRole.ADMIN) {
            throw new ForbiddenException("Only Admin can create tickets");
        }

        User assignedTo = userRepository.findById(request.getAssignedToId())
                .orElseThrow(() -> new BadRequestException("Assigned user not found"));

        if (assignedTo.getRole() != UserRole.EMPLOYEE ||
                assignedTo.getAccountStatus() != AccountStatus.ACCEPTED) {
            throw new BadRequestException("Selected user is not eligible for ticket assignment");
        }


        LabelMaster label = labelMasterRepository.findById(request.getLabelId())
                .orElseThrow(() -> new BadRequestException("Label not found"));


        StatusMaster todoStatus = statusMasterRepository
                .findByStatusCodeIgnoreCase("TODO")
                .orElseThrow(() -> new BadRequestException("TODO status not found in status_master"));

        Ticket ticket = Ticket.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .label(label)
                .currentStatus(todoStatus)
                .createdBy(createdBy)
                .assignedTo(assignedTo)
                .build();

        Ticket savedTicket = ticketRepository.save(ticket);


        if (request.getAttachmentUrls() != null && !request.getAttachmentUrls().isEmpty()) {

            for (String url : request.getAttachmentUrls()) {
                if (url == null || url.isBlank()) continue;

                TicketAttachment attachment = TicketAttachment.builder()
                        .ticket(savedTicket)
                        .attachmentUrl(url.trim())
                        .attachmentType(detectAttachmentType(url))
                        .uploadedBy(createdBy)
                        .build();

                ticketAttachmentRepository.save(attachment);
            }
        }

        TicketStatusHistory history = TicketStatusHistory.builder()
                .ticket(savedTicket)
                .fromStatus(null)
                .toStatus(todoStatus)
                .changedBy(createdBy)
                .build();

        ticketStatusHistoryRepository.save(history);

        return TicketCreatedResponseDto.builder()
                .ticketId(savedTicket.getTicketId())
                .message("Ticket created successfully")
                .build();
    }


    private AttachmentType detectAttachmentType(String url) {
        String lower = url.toLowerCase();

        if (lower.contains("/video/upload") || lower.matches(".*\\.(mp4|mov|avi|mkv)$")) {
            return AttachmentType.VIDEO;
        }
        if (lower.contains("/image/upload") || lower.matches(".*\\.(png|jpg|jpeg|webp|gif)$")) {
            return AttachmentType.IMAGE;
        }
        return AttachmentType.URL;
    }


    @Override
    public TicketDetailsResponseDto getTicketDetails(Long ticketId) {

        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new BadRequestException("Ticket not found"));

        List<TicketAttachmentResponseDto> attachments = ticketAttachmentRepository
                .findAllByTicket_TicketId(ticketId)
                .stream()
                .map(a -> TicketAttachmentResponseDto.builder()
                        .attachmentId(a.getAttachmentId())
                        .attachmentType(a.getAttachmentType())
                        .attachmentUrl(a.getAttachmentUrl())
                        .uploadedById(a.getUploadedBy().getUserId())
                        .uploadedByUsername(a.getUploadedBy().getUsername())
                        .uploadedAt(a.getUploadedAt())
                        .build())
                .toList();


        List<TicketCommentResponseDto> comments = ticketCommentRepository
                .findAllByTicket_TicketIdOrderByCreatedAtDesc(ticketId)
                .stream()
                .map(c -> TicketCommentResponseDto.builder()
                        .commentId(c.getCommentId())
                        .contentHtml(c.getContentHtml())
                        .authorId(c.getAuthor().getUserId())
                        .authorUsername(c.getAuthor().getUsername())
                        .createdAt(c.getCreatedAt())
                        .build())
                .toList();


        List<TicketStatusHistoryResponseDto> history = ticketStatusHistoryRepository
                .findAllByTicket_TicketIdOrderByChangedAtDesc(ticketId)
                .stream()
                .map(h -> TicketStatusHistoryResponseDto.builder()
                        .historyId(h.getHistoryId())
                        .fromStatusId(h.getFromStatus() == null ? null : h.getFromStatus().getStatusId())
                        .fromStatusName(h.getFromStatus() == null ? null : h.getFromStatus().getStatusName())
                        .toStatusId(h.getToStatus().getStatusId())
                        .toStatusName(h.getToStatus().getStatusName())
                        .changedById(h.getChangedBy().getUserId())
                        .changedByUsername(h.getChangedBy().getUsername())
                        .changedAt(h.getChangedAt())
                        .build())
                .toList();

        return TicketDetailsResponseDto.builder()
                .ticketId(ticket.getTicketId())
                .title(ticket.getTitle())
                .description(ticket.getDescription())

                .labelId(ticket.getLabel().getLabelId())
                .labelName(ticket.getLabel().getLabelName())

                .statusId(ticket.getCurrentStatus().getStatusId())
                .statusName(ticket.getCurrentStatus().getStatusName())
                .statusCode(ticket.getCurrentStatus().getStatusCode())

                .createdById(ticket.getCreatedBy().getUserId())
                .createdByUsername(ticket.getCreatedBy().getUsername())

                .assignedToId(ticket.getAssignedTo().getUserId())
                .assignedToUsername(ticket.getAssignedTo().getUsername())

                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())

                .attachments(attachments)
                .comments(comments)
                .statusHistory(history)
                .build();
    }

    @Override
    public TicketCommentResponseDto addComment(Long ticketId, AddCommentRequestDto request) {

        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        User currentUser = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new BadRequestException("User not found"));

        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new BadRequestException("Ticket not found"));

        boolean isAdmin = currentUser.getRole() == UserRole.ADMIN;
        boolean isAssignedUser = ticket.getAssignedTo().getUserId().equals(currentUser.getUserId());


        if (!isAdmin && !isAssignedUser) {
            throw new ForbiddenException("You are not allowed to comment on this ticket");
        }

        TicketComment comment = TicketComment.builder()
                .ticket(ticket)
                .author(currentUser)
                .contentHtml(request.getContentHtml())
                .build();

        TicketComment saved = ticketCommentRepository.save(comment);

        return TicketCommentResponseDto.builder()
                .commentId(saved.getCommentId())
                .contentHtml(saved.getContentHtml())
                .authorId(currentUser.getUserId())
                .authorUsername(currentUser.getUsername())
                .createdAt(saved.getCreatedAt())
                .build();
    }

    @Override
    public void updateStatus(Long ticketId, UpdateStatusRequestDto request) {

        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        User currentUser = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new BadRequestException("User not found"));

        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new BadRequestException("Ticket not found"));

        boolean isAdmin = currentUser.getRole() == UserRole.ADMIN;
        boolean isAssignedUser = ticket.getAssignedTo().getUserId().equals(currentUser.getUserId());


        if (!isAdmin && !isAssignedUser) {
            throw new ForbiddenException("You are not allowed to update this ticket status");
        }

        StatusMaster currentStatus = ticket.getCurrentStatus();


        if (Boolean.TRUE.equals(currentStatus.getIsFinal())
                || "DEPLOYED_DONE".equalsIgnoreCase(currentStatus.getStatusCode())
                || "DONE".equalsIgnoreCase(currentStatus.getStatusCode())) {

            throw new ForbiddenException("Ticket is completed. Status cannot be changed.");
        }

        StatusMaster newStatus = statusMasterRepository.findById(request.getStatusId())
                .orElseThrow(() -> new BadRequestException("Status not found"));


        if (Boolean.TRUE.equals(newStatus.getIsAdminOnly()) && !isAdmin) {
            throw new ForbiddenException("Only Admin can move ticket to this status");
        }


        if (currentStatus.getStatusId().equals(newStatus.getStatusId())) {
            throw new BadRequestException("Ticket is already in the selected status");
        }


        ticket.setCurrentStatus(newStatus);
        ticketRepository.save(ticket);


        TicketStatusHistory history = TicketStatusHistory.builder()
                .ticket(ticket)
                .fromStatus(currentStatus)
                .toStatus(newStatus)
                .changedBy(currentUser)
                .build();

        ticketStatusHistoryRepository.save(history);
    }



    @Override
    public GenericMessageResponseDto updateTicket(Long ticketId, UpdateTicketRequestDto request) {

        User currentUser = getCurrentUser();


        if (currentUser.getRole() != UserRole.ADMIN) {
            throw new ForbiddenException("Only Admin can update ticket details");
        }

        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new NotFoundException("Ticket not found"));


        ticket.setTitle(request.getTitle());
        ticket.setDescription(request.getDescription());

        LabelMaster label = labelMasterRepository.findById(request.getLabelId())
                .orElseThrow(() -> new BadRequestException("Invalid label"));

        ticket.setLabel(label);

        User assignedUser = userRepository.findById(request.getAssignedTo())
                .orElseThrow(() -> new BadRequestException("Assigned user not found"));


        if (assignedUser.getRole() != UserRole.EMPLOYEE || assignedUser.getAccountStatus() != AccountStatus.ACCEPTED) {
            throw new BadRequestException("Only ACCEPTED employees can be assigned");
        }

        ticket.setAssignedTo(assignedUser);

        ticketRepository.save(ticket);

        return GenericMessageResponseDto.builder()
                .message("Ticket updated successfully ")
                .build();
    }

    @Override
    public GenericMessageResponseDto deleteTicket(Long ticketId) {

        User currentUser = getCurrentUser();

        if (currentUser.getRole() != UserRole.ADMIN) {
            throw new ForbiddenException("Only Admin can delete tickets");
        }

        Ticket ticket=ticketRepository.findById(ticketId)
                .orElseThrow(()-> new NotFoundException("Ticket not found"));


        ticketRepository.delete(ticket);

        return GenericMessageResponseDto.builder()
                .message("Ticket deleted successfully")
                .build();
    }


    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ForbiddenException("Unauthorized"));
    }

    @Override
    public PageResponse<TicketListItemResponseDto> getMyTickets(
            String search,
            Long statusId,
            Long labelId,
            LocalDate createdFrom,
            LocalDate createdTo,
            int page,
            int size
    ) {


        User currentUser = getCurrentUser();


        TicketFilterRequest filter = TicketFilterRequest.builder()
                .search(search)
                .statusIds(statusId == null ? null : List.of(statusId))
                .labelIds(labelId == null ? null : List.of(labelId))
                .assignedToId(currentUser.getUserId())
                .createdFrom(createdFrom)
                .createdTo(createdTo)
                .sortBy("createdAt")
                .sortDir("desc")
                .build();

        Pageable pageable = PageRequest.of(page - 1, size, Sort.by("createdAt").descending());

        Page<Ticket> ticketPage = ticketRepository.findAll(
                TicketSpecifications.withFilters(filter),
                pageable
        );

        List<TicketListItemResponseDto> items = ticketPage.getContent()
                .stream()
                .map(ticketMapper::toListItemDto)
                .toList();

        return PageResponse.<TicketListItemResponseDto>builder()
                .items(items)
                .page(page)
                .pageSize(size)
                .total(ticketPage.getTotalElements())
                .build();
    }

}










