import React from "react";
import styled from "styled-components";
import { Table, Tag, List, Card, Descriptions } from "antd";
import { useNavigate } from "react-router-dom";

const ResponsiveContainer = styled.div`
  .mobile-cards {
    display: none;
  }

  @media (max-width: 768px) {
    .desktop-table {
      display: none;
    }
    .mobile-cards {
      display: block;
    }
  }
`;

const StyledTable = styled(Table)`
  .ant-table {
    background: transparent;
  }

  .ant-table-wrapper {
    border-radius: 12px;
    overflow: hidden;
  }

  .ant-table-thead > tr > th {
    background: linear-gradient(135deg, #f5f7fa, #f0f2f5) !important;
    font-weight: 700;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #394151 !important;
    border-bottom: 2px solid #e4e8ec !important;
    padding: 16px 12px !important;
  }

  .ant-table-tbody > tr:hover > td {
    background-color: #fafbfc !important;
  }

  .ant-table-tbody > tr > td {
    padding: 14px 12px !important;
    font-size: 14px;
    color: #2c3e50;
    border-bottom: 1px solid #f0f2f5 !important;
  }

  .ant-table-tbody > tr > td strong {
    color: #1f3a5f;
    font-weight: 600;
  }
`;

const StyledCard = styled(Card)`
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
  border: 1px solid rgba(224, 228, 235, 0.5) !important;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1) !important;
    transform: translateY(-2px);
  }

  .ant-card-head {
    background: linear-gradient(135deg, #f9fafb, #f5f7fa) !important;
    border-bottom: 1px solid #e4e8ec !important;
    padding: 16px !important;
    border-radius: 12px 12px 0 0 !important;
  }

  .ant-card-head-title {
    font-weight: 600;
    color: #1f3a5f;
    font-size: 14px;
  }

  .ant-card-body {
    padding: 16px !important;
    background-color: #fafbfc;
  }

  .ant-descriptions-item-label {
    font-weight: 700;
    color: #7a8b99;
    text-transform: uppercase;
    font-size: 11px;
    letter-spacing: 0.5px;
    background-color: #f5f7fa;
    border-radius: 4px;
    padding: 8px !important;
  }

  .ant-descriptions-item-content {
    color: #2c3e50;
    font-weight: 500;
    padding: 8px !important;
  }
`;

export default function TicketsTable({
  tickets = [],
  loading,
  page,
  pageSize,
  total,
  onPageChange,
}) {
  const navigate = useNavigate();
  const safeTickets = Array.isArray(tickets) ? tickets : [];

  const columns = [
    { title: "Ticket ID", dataIndex: "ticketId", key: "ticketId", width: 80 },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (v) => <b>{v}</b>,
    },
    {
      title: "Label",
      dataIndex: "labelName",
      render: (v) => <Tag>{v || "-"}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "statusName",
      render: (v) => <Tag color="blue">{v || "-"}</Tag>,
    },
    {
      title: "Assigned To",
      dataIndex: "assignedToUsername",
      render: (v) => v || "-",
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      render: (v) => (v ? new Date(v).toLocaleString() : "-"),
    },
  ];

  const paginationConfig = {
    current: page,
    pageSize,
    total,
    onChange: onPageChange,
    showSizeChanger: false,
    align: "center",
    style: { marginTop: "20px" },
  };

  return (
    <ResponsiveContainer>
      <div className="desktop-table">
        <StyledTable
          rowKey="ticketId"
          columns={columns}
          dataSource={safeTickets}
          loading={loading}
          pagination={paginationConfig}
          onRow={(record) => ({
            onClick: () => navigate(`/tickets/${record.ticketId}`),
            style: { cursor: "pointer" },
          })}
        />
      </div>

      <div className="mobile-cards">
        <List
          loading={loading}
          dataSource={safeTickets}
          pagination={paginationConfig}
          renderItem={(ticket) => (
            <List.Item style={{ padding: "10px 0", border: "none" }}>
              <StyledCard
                hoverable
                style={{ width: "100%" }}
                title={<span>ID: {ticket.ticketId}</span>}
                extra={<Tag color="blue">{ticket.statusName}</Tag>}
                onClick={() => navigate(`/tickets/${ticket.ticketId}`)}
              >
                <Descriptions column={1} size="small" bordered>
                  <Descriptions.Item label="Title">
                    <b>{ticket.title}</b>
                  </Descriptions.Item>
                  <Descriptions.Item label="Label">
                    <Tag>{ticket.labelName || "-"}</Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Assigned">
                    {ticket.assignedToUsername || "-"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Created">
                    {ticket.createdAt
                      ? new Date(ticket.createdAt).toLocaleDateString()
                      : "-"}
                  </Descriptions.Item>
                </Descriptions>
              </StyledCard>
            </List.Item>
          )}
        />
      </div>
    </ResponsiveContainer>
  );
}
