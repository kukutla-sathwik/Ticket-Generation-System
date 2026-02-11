import React from "react";
import { Card, Descriptions, Tag, Typography } from "antd";
import styled from "styled-components";

const { Title, Paragraph, Text } = Typography;

const StyledCard = styled(Card)`
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 16px;

  width: 100%;
  max-width: 100%;
  overflow: hidden;

  .ant-descriptions-view {
    width: 100%;
    overflow-x: auto;
  }

  .ant-descriptions-item-label {
    white-space: nowrap;
    background-color: #fafafa !important;
    font-weight: 600;

    width: auto;
  }

  .ant-descriptions-item-content {
    background-color: #ffffff;

    word-break: break-word;
    overflow-wrap: anywhere;

    min-width: 0;
  }

  @media (max-width: 768px) {
    .ant-descriptions-item-label {
      font-size: 13px;
      padding: 8px !important;
    }

    .ant-descriptions-item-content {
      font-size: 13px;
      padding: 8px !important;
    }
  }
`;

function formatDateTime(dateStr) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleString();
}

export default function TicketInfoCard({ ticket }) {
  return (
    <StyledCard>
      <Title level={4} style={{ marginBottom: 20 }}>
        Ticket Details
      </Title>

      <Descriptions
        bordered
        size="middle"
        column={{ xxl: 2, xl: 2, lg: 2, md: 2, sm: 1, xs: 1 }}
      >
        <Descriptions.Item label="Ticket ID">
          <Text strong>#{ticket?.ticketId ?? "-"}</Text>
        </Descriptions.Item>

        <Descriptions.Item label="Label">
          <Tag color="orange">{ticket?.labelName ?? "-"}</Tag>
        </Descriptions.Item>

        <Descriptions.Item label="Status">
          <Tag color="blue" style={{ fontWeight: "bold" }}>
            {ticket?.statusName ?? "-"}
          </Tag>
        </Descriptions.Item>

        <Descriptions.Item label="Created At">
          {formatDateTime(ticket?.createdAt)}
        </Descriptions.Item>

        <Descriptions.Item label="Assigned To">
          {ticket?.assignedToUsername || "Unassigned"}
        </Descriptions.Item>

        <Descriptions.Item label="Created By">
          {ticket?.createdByUsername ?? "-"}
        </Descriptions.Item>

        <Descriptions.Item label="Title" span={2}>
          <Text strong style={{ fontSize: "16px" }}>
            {ticket?.title ?? "-"}
          </Text>
        </Descriptions.Item>

        <Descriptions.Item label="Description" span={2}>
          <Paragraph style={{ margin: 0, whiteSpace: "pre-wrap" }}>
            {ticket?.description || "No description provided."}
          </Paragraph>
        </Descriptions.Item>
      </Descriptions>
    </StyledCard>
  );
}
