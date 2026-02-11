package com.backend.ticketgenerationsystem.specification;

import com.backend.ticketgenerationsystem.dto.request.TicketFilterRequest;
import com.backend.ticketgenerationsystem.entity.Ticket;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

public class TicketSpecifications {



    public static Specification<Ticket> withFilters(TicketFilterRequest filter) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (filter == null) {
                return cb.conjunction();
            }


            if (filter.getSearch() != null && !filter.getSearch().trim().isEmpty()) {
                String likePattern = "%" + filter.getSearch().trim().toLowerCase() + "%";
                predicates.add(
                        cb.or(
                                cb.like(cb.lower(root.get("title")), likePattern),
                                cb.like(cb.lower(root.get("description")), likePattern)
                        )
                );
            }


            if (filter.getLabelIds() != null && !filter.getLabelIds().isEmpty()) {
                predicates.add(root.get("label").get("labelId").in(filter.getLabelIds()));
            }


            if (filter.getStatusIds() != null && !filter.getStatusIds().isEmpty()) {
                predicates.add(root.get("currentStatus").get("statusId").in(filter.getStatusIds()));
            }


            if (filter.getAssignedToId() != null) {
                predicates.add(cb.equal(root.get("assignedTo").get("userId"), filter.getAssignedToId()));
            }


            if (filter.getCreatedById() != null) {
                predicates.add(cb.equal(root.get("createdBy").get("userId"), filter.getCreatedById()));
            }


            if (filter.getCreatedFrom() != null) {
                LocalDateTime fromDateTime = filter.getCreatedFrom().atStartOfDay();
                predicates.add(cb.greaterThanOrEqualTo(root.get("createdAt"), fromDateTime));
            }


            if (filter.getCreatedTo() != null) {
                LocalDateTime toDateTime = filter.getCreatedTo().atTime(LocalTime.MAX);
                predicates.add(cb.lessThanOrEqualTo(root.get("createdAt"), toDateTime));
            }



            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}