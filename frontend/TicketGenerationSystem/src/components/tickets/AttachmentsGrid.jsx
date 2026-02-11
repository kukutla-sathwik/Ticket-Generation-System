import React from "react";
import { Card, Empty, Image, Typography } from "antd";
import styled from "styled-components";

const ResponsiveCard = styled(Card)`
  border-radius: 16px;
`;

const Grid = styled.div`
  display: grid;
  gap: 12px;

  grid-template-columns: repeat(1, 1fr);

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1100px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const AttachmentBox = styled.div`
  border: 1px solid #f0f0f0;
  border-radius: 14px;
  padding: 10px;
  background: white;
`;

export default function AttachmentsGrid({ attachments = [] }) {
  return (
    <ResponsiveCard>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        Attachments
      </Typography.Title>

      {attachments.length === 0 ? (
        <Empty description="No attachments" />
      ) : (
        <Grid>
          {attachments.map((a) => (
            <AttachmentBox key={a.attachmentId}>
              <Typography.Text strong>{a.attachmentType}</Typography.Text>

              <div style={{ marginTop: 8 }}>
                {a.attachmentType === "IMAGE" ? (
                  <Image
                    src={a.attachmentUrl}
                    alt="attachment"
                    style={{ borderRadius: 12 }}
                  />
                ) : (
                  <a href={a.attachmentUrl} target="_blank" rel="noreferrer">
                    {a.attachmentUrl}
                  </a>
                )}
              </div>

              <div style={{ marginTop: 10 }}>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  Uploaded by {a.uploadedByUsername}
                </Typography.Text>
              </div>
            </AttachmentBox>
          ))}
        </Grid>
      )}
    </ResponsiveCard>
  );
}
