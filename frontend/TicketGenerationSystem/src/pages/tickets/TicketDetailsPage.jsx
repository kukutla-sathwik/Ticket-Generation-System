import React, { useMemo, useState } from "react";
import styled from "styled-components";
import {
  Button,
  Card,
  Divider,
  Input,
  message,
  Select,
  Spin,
  Tag,
  Timeline,
  Typography,
  Empty,
  Space,
} from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  addTicketComment,
  getTicketDetails,
  updateTicketStatus,
} from "../../api/ticketDetails.api";
import { updateTicket, deleteTicket } from "../../api/tickets.api";
import {
  fetchStatuses,
  fetchLabels,
  fetchAssignableUsers,
} from "../../api/master.api";

import EditTicketModal from "../../components/tickets/EditTicketModal";
import TicketInfoCard from "../../components/tickets/TicketInfoCard";
import AttachmentsGrid from "../../components/tickets/AttachmentsGrid";
import StatusHistoryTimeline from "../../components/tickets/StatusHistoryTimeline";

const { Title, Text } = Typography;

const Wrapper = styled.div`
  min-height: 100vh;
  padding: 24px;
  background-color: #f8f9fa;

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  overflow-x: hidden;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;

  @media (max-width: 1233px) {
    grid-template-columns: 1fr;
  }
`;

const CommentSection = styled(Card)`
  border-radius: 16px;
  margin-top: 24px;
  .ant-card-head-title {
    font-size: 18px;
  }
`;

const CommentInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fff;
  padding: 16px;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
`;

const HtmlBox = styled.div`
  padding: 12px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #eee;
  margin-top: 8px;
  overflow-wrap: break-word;
  word-wrap: break-word;
`;

function formatDateTime(d) {
  if (!d) return "-";
  return new Date(d).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function TicketDetailsPage() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { role, userId } = useAuth();

  const isAdmin = role === "ADMIN";
  const [editOpen, setEditOpen] = useState(false);
  const [commentHtml, setCommentHtml] = useState("");

  // Queries
  const {
    data: ticket,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ticket-details", ticketId],
    queryFn: () => getTicketDetails(ticketId),
    enabled: !!ticketId,
  });

  const { data: statuses = [] } = useQuery({
    queryKey: ["master-statuses"],
    queryFn: fetchStatuses,
    staleTime: 60 * 1000,
  });

 

  const { data: labels = [] } = useQuery({
    queryKey: ["labels"],
    queryFn: fetchLabels,
    enabled: isAdmin && editOpen,
  });

  const { data: assignableUsers = [] } = useQuery({
    queryKey: ["assignable-users"],
    queryFn: fetchAssignableUsers,
    enabled: isAdmin && editOpen,
  });



  const isAssignedToMe = Number(ticket?.assignedToId) === Number(userId);
  const canComment = isAdmin || isAssignedToMe;
  const canUpdateStatus = isAdmin || isAssignedToMe;


   const statusOptions = useMemo(
    () => statuses.filter((s) => {
      if(isAdmin){
        return true
      }
      else if(!s.value){
        return true;
      }
      return false 


    }
    ).map((ele)=>(
      {value:ele.id,label:ele.name}
    ))
  ,[statuses,isAdmin]);

  const updateMutation = useMutation({
    mutationFn: updateTicket,
    onSuccess: () => {
      message.success("Ticket updated");
      queryClient.invalidateQueries({ queryKey: ["ticket-details", ticketId] });
      setEditOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTicket,
    onSuccess: () => {
      message.success("Ticket deleted");
      navigate("/tickets");
    },
  });

  const addCommentMutation = useMutation({
    mutationFn: addTicketComment,
    onSuccess: () => {
      message.success("Comment added");
      setCommentHtml("");
      queryClient.invalidateQueries({ queryKey: ["ticket-details", ticketId] });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: updateTicketStatus,
    onSuccess: () => {
      message.success("Status updated");
      queryClient.invalidateQueries({ queryKey: ["ticket-details", ticketId] });
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message || "Failed to update status";
      message.error(errorMessage);
    },
  });

  

  if (isLoading)
    return (
      <Wrapper>
        <Spin size="large" />
      </Wrapper>
    );

  if (isError || !ticket) {
    return (
      <Wrapper>
        <Card style={{ textAlign: "center", padding: "40px" }}>
          <Empty
            description={isError ? "Error loading ticket" : "Ticket not found"}
          />
          <Button
            onClick={() => navigate("/tickets")}
            style={{ marginTop: 16 }}
          >
            Back to List
          </Button>
        </Card>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Container>
        <PageHeader>
          <Space direction="vertical" size={4}>
            <Title level={2} style={{ margin: 0 }}>
              Ticket #{ticket.ticketId}
            </Title>
            <Space split={<Divider type="vertical" />}>
              <Text strong style={{ fontSize: 16 }}>
                {ticket.title}
              </Text>
              <Tag color="blue">{ticket.statusName}</Tag>
            </Space>
          </Space>

          <Space size="middle">
            {isAdmin && (
              <>
                <Button type="primary" onClick={() => setEditOpen(true)}>
                  Edit
                </Button>
                <Button danger onClick={() => deleteMutation.mutate(ticketId)}>
                  Delete
                </Button>
              </>
            )}
            <Button onClick={() => navigate("/tickets")}>Back</Button>
          </Space>
        </PageHeader>

        <MainGrid>
          <div>
            <TicketInfoCard ticket={ticket} />

            <Card
              title="Attachments"
              style={{ marginTop: 24, borderRadius: 16 }}
            >
              <AttachmentsGrid attachments={ticket.attachments || []} />
            </Card>

            <CommentSection title="Comments & Discussion">
              <CommentInputWrapper>
                <Text type="secondary" strong>
                  {canComment ? "Add a response" : "Comments restricted"}
                </Text>
                <Input.TextArea
                  rows={4}
                  placeholder="Type your comment here..."
                  value={commentHtml}
                  onChange={(e) => setCommentHtml(e.target.value)}
                  disabled={!canComment}
                />
                <Button
                  type="primary"
                  style={{ width: "fit-content", alignSelf: "flex-end" }}
                  disabled={!canComment || !commentHtml.trim()}
                  loading={addCommentMutation.isPending}
                  onClick={() =>
                    addCommentMutation.mutate({
                      ticketId,
                      contentHtml: commentHtml,
                    })
                  }
                >
                  Send Comment
                </Button>
              </CommentInputWrapper>

              <Divider />

              {ticket.comments?.length > 0 ? (
                <Timeline
                  items={ticket.comments.map((c) => ({
                    color: "blue",
                    children: (
                      <div style={{ paddingBottom: 16 }}>
                        <Space
                          style={{
                            justifyContent: "space-between",
                            width: "100%",
                          }}
                        >
                          <Text strong>{c.authorUsername}</Text>
                          <Text type="secondary" style={{ fontSize: 12 }}>
                            {formatDateTime(c.createdAt)}
                          </Text>
                        </Space>
                        <HtmlBox
                          dangerouslySetInnerHTML={{ __html: c.contentHtml }}
                        />
                      </div>
                    ),
                  }))}
                />
              ) : (
                <Empty description="No comments yet" />
              )}
            </CommentSection>
          </div>

          <Space direction="vertical" size={24} style={{ width: "100%" }}>
            <Card title="Status Management" borderRadius={16}>
              <Space direction="vertical" style={{ width: "100%" }}>
                <Text type="secondary">Update current progress:</Text>
                <Select
                  style={{ width: "100%" }}
                  size="large"
                  options={statusOptions}
                  disabled={!canUpdateStatus}
                  value={ticket.statusId}
                  onChange={(val) =>
                    updateStatusMutation.mutate({ ticketId, statusId: val })
                  }
                />
                {!canUpdateStatus && (
                  <Text type="warning" style={{ fontSize: 12 }}>
                    Only assigned users or admins can change status.
                  </Text>
                )}
              </Space>
            </Card>

            <StatusHistoryTimeline history={ticket.statusHistory || []} />
          </Space>
        </MainGrid>

        {isAdmin && (
          <EditTicketModal
            open={editOpen}
            onClose={() => setEditOpen(false)}
            ticket={ticket}
            labels={labels}
            assignableUsers={assignableUsers}
            loading={updateMutation.isPending}
            onSubmit={(payload) => updateMutation.mutate({ ticketId, payload })}
          />
        )}
      </Container>
    </Wrapper>
  );
}
