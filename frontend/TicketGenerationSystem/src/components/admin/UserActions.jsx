import React from "react";
import styled from "styled-components";
import { Button, Popconfirm, Space } from "antd";

const MobileActionButton = styled(Button)`
  width: 100% !important;
  font-size: 14px !important;
  padding: 8px 12px !important;
  border-radius: 8px !important;
`;

export default function UserActions({
  user,
  onApprove,
  onDecline,
  onRemove,
  onResetPassword,
  loadingApprove,
  loadingDecline,
  loadingRemove,
  isMobile = false,
}) {
  const isPending = user.accountStatus === "PENDING";
  const isEmployee = user.role === "EMPLOYEE";

  if (isMobile) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {isPending && (
          <>
            <MobileActionButton
              type="primary"
              loading={loadingApprove}
              onClick={() => onApprove(user)}
            >
              Approve
            </MobileActionButton>

            <MobileActionButton
              danger
              loading={loadingDecline}
              onClick={() => onDecline(user.userId)}
            >
              Decline
            </MobileActionButton>
          </>
        )}

        {!isPending && (
          <MobileActionButton
            onClick={() => onResetPassword(user)}
            style={{ borderColor: "#fa8c16", color: "#fa8c16" }}
          >
            Reset Password
          </MobileActionButton>
        )}

        {isEmployee && (
          <Popconfirm
            title="Remove employee?"
            description="This will permanently delete the employee."
            okText="Yes"
            cancelText="No"
            onConfirm={() => onRemove(user.userId)}
          >
            <MobileActionButton danger loading={loadingRemove}>
              Remove
            </MobileActionButton>
          </Popconfirm>
        )}
      </div>
    );
  }

  return (
    <Space wrap>
      {isPending && (
        <>
          <Button
            type="primary"
            size="small"
            loading={loadingApprove}
            onClick={() => onApprove(user)}
            style={{ borderRadius: 6 }}
          >
            Approve
          </Button>

          <Button
            danger
            size="small"
            loading={loadingDecline}
            onClick={() => onDecline(user.userId)}
            style={{ borderRadius: 6 }}
          >
            Decline
          </Button>
        </>
      )}

      {!isPending && (
        <Button
          size="small"
          onClick={() => onResetPassword(user)}
          style={{ borderRadius: 6, borderColor: "#fa8c16", color: "#fa8c16" }}
        >
          Reset Password
        </Button>
      )}

      {isEmployee && (
        <Popconfirm
          title="Remove employee?"
          description="This will permanently delete the employee."
          okText="Yes"
          cancelText="No"
          onConfirm={() => onRemove(user.userId)}
        >
          <Button
            danger
            size="small"
            loading={loadingRemove}
            style={{ borderRadius: 6 }}
          >
            Remove
          </Button>
        </Popconfirm>
      )}
    </Space>
  );
}
