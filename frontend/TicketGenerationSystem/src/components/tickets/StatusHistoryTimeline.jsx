import React from "react";
import { Card, Empty, Timeline, Typography } from "antd";
import styled from "styled-components";

const ResponsiveCard = styled(Card)`
  border-radius: 16px;
`;

function formatDateTime(dateStr) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleString();
}

export default function StatusHistoryTimeline({ history = [] }) {
  return (
    <ResponsiveCard>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        Status History
      </Typography.Title>

      {history.length === 0 ? (
        <Empty description="No status history yet" />
      ) : (
        <Timeline
          items={history.map((h) => ({
            children: (
              <div>
                <Typography.Text strong>
                  {h.fromStatusName ? `${h.fromStatusName} → ` : ""}
                  {h.toStatusName}
                </Typography.Text>
                <br />
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  Changed by {h.changedByUsername}  {formatDateTime(h.changedAt)}
                </Typography.Text>
              </div>
            ),
          }))}
        />
      )}
    </ResponsiveCard>
  );
}
