import React from "react";
import styled from "styled-components";
import { Table, Spin, List, Card, Descriptions, Typography } from "antd";
import UserStatusTag from "./UserStatusTag";
import UserActions from "./UserActions";

const { Text } = Typography;

const ResponsiveWrapper = styled.div`
  .desktop-view {
    display: block;
  }
  .mobile-view {
    display: none;
  }

  @media (max-width: 840px) {
    .desktop-view {
      display: none;
    }
    .mobile-view {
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
`;

const StyledUserCard = styled(Card)`
  margin-bottom: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(224, 228, 235, 0.5);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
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
  }

  .ant-card-body {
    padding: 16px;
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
    padding: 12px 8px !important;
  }

  .ant-descriptions-item-content {
    color: #2c3e50;
    font-weight: 500;
    padding: 12px 8px !important;
  }
`;

export default function UsersTable({
  data = [],
  isLoading,
  onApprove,
  onDecline,
  onRemove,
  onResetPassword,
  loadingApprove,
  loadingDecline,
  loadingRemove,
}) {
  const columns = [
    { title: "User ID", dataIndex: "userId", key: "userId", width: 90 },
    { title: "Username", dataIndex: "username", key: "username" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Role", dataIndex: "role", key: "role", width: 120 },
    {
      title: "Status",
      dataIndex: "accountStatus",
      render: (status) => <UserStatusTag status={status} />,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, user) => (
        <UserActions
          user={user}
          onApprove={onApprove}
          onDecline={onDecline}
          onRemove={onRemove}
          onResetPassword={onResetPassword}
          loadingApprove={loadingApprove}
          loadingDecline={loadingDecline}
          loadingRemove={loadingRemove}
        />
      ),
    },
  ];

  if (isLoading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <ResponsiveWrapper>
      <div className="desktop-view">
        <StyledTable
          rowKey="userId"
          columns={columns}
          dataSource={data}
          pagination={{ pageSize: 8 }}
          locale={{ emptyText: "No users found" }}
        />
      </div>

      <div className="mobile-view">
        <List
          dataSource={data}
          locale={{ emptyText: "No users found" }}
          renderItem={(user) => (
            <StyledUserCard>
              <Descriptions column={1} size="small" bordered>
                <Descriptions.Item label="User ID">
                  <Text strong>#{user.userId}</Text>
                </Descriptions.Item>

                <Descriptions.Item label="Username">
                  {user.username}
                </Descriptions.Item>

                <Descriptions.Item label="Email">
                  {user.email}
                </Descriptions.Item>

                <Descriptions.Item label="Role">
                  <Text type="secondary">{user.role}</Text>
                </Descriptions.Item>

                <Descriptions.Item label="Status">
                  <UserStatusTag status={user.accountStatus} />
                </Descriptions.Item>

                <Descriptions.Item label="Created At">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleString()
                    : "-"}
                </Descriptions.Item>
              </Descriptions>

              <div
                style={{
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: "1px solid #f0f0f0",
                }}
              >
                <UserActions
                  user={user}
                  onApprove={onApprove}
                  onDecline={onDecline}
                  onRemove={onRemove}
                  onResetPassword={onResetPassword}
                  loadingApprove={loadingApprove}
                  loadingDecline={loadingDecline}
                  loadingRemove={loadingRemove}
                  isMobile 
                />
              </div>
            </StyledUserCard>
          )}
        />
      </div>
    </ResponsiveWrapper>
  );
}
