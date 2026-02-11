import React, { useState } from "react";
import styled from "styled-components";
import { Card, Tabs, message, Typography } from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  approveUser,
  declineUser,
  fetchAllUsers,
  fetchPendingUsers,
  removeEmployee,
  resetUserPassword,
} from "../../api/admin.api";
import UsersTable from "../../components/admin/UsersTable";
import ResetUserPasswordModal from "../../components/admin/ResetUserPasswordModal";
import ApproveUserRoleModal from "../../components/admin/ApproveUserRoleModal";
import { useAuth } from "../../context/AuthContext";

const Wrapper = styled.div`
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);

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

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const StyledCard = styled(Card)`
  border-radius: 16px !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
  border: 1px solid rgba(224, 228, 235, 0.5) !important;
  overflow: hidden;

  .ant-card-body {
    padding: 24px !important;
  }

  .ant-tabs {
    .ant-tabs-nav {
      background: linear-gradient(135deg, #f9fafb, #f5f7fa) !important;
      padding: 16px 24px 0 24px;
      margin: -24px -24px 16px -24px;
      border-bottom: 2px solid #e4e8ec;
    }

    .ant-tabs-tab {
      font-weight: 600;
      font-size: 14px;
      color: #7a8b99;
      border-radius: 8px 8px 0 0 !important;
      transition: all 0.2s ease;
      padding: 12px 16px !important;
      margin-bottom: 0;
    }

    .ant-tabs-tab:hover {
      color: #4096ff !important;
      background-color: rgba(64, 150, 255, 0.04);
    }

    .ant-tabs-tab-active {
      background: linear-gradient(135deg, #ffffff, #f9fafb) !important;

      .ant-tabs-tab-btn {
        color: #1677dd !important;
        font-weight: 700;
      }
    }

    .ant-tabs-ink-bar {
      background: linear-gradient(90deg, #4096ff, #1677dd) !important;
      height: 3px !important;
    }
  }
`;

const TitleWrapper = styled.div`
  margin-bottom: 24px;

  .ant-typography-title {
    color: #1f3a5f !important;
    font-weight: 700 !important;
    margin-bottom: 8px !important;
    font-size: 28px !important;
  }

  .title-subtitle {
    color: #7a8b99;
    font-size: 14px;
    font-weight: 500;
  }
`;

export default function UserApprovalPage() {
  const queryClient = useQueryClient();
  const { role } = useAuth();

  const [tab, setTab] = useState("pending");

  const [resetOpen, setResetOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [selectedApproveUser, setSelectedApproveUser] = useState(null);

  const isAdmin = role === "ADMIN";

  const pendingQuery = useQuery({
    queryKey: ["admin-users-pending"],
    queryFn: fetchPendingUsers,
    enabled: isAdmin,
    staleTime: 10 * 1000,
  });

  const allUsersQuery = useQuery({
    queryKey: ["admin-users-all"],
    queryFn: fetchAllUsers,
    enabled: isAdmin,
    staleTime: 10 * 1000,
  });

  const approveMutation = useMutation({
    mutationFn: approveUser,
    onSuccess: (res) => {
      message.success(res?.message || "Approved");
      queryClient.invalidateQueries({ queryKey: ["admin-users-pending"] });
      queryClient.invalidateQueries({ queryKey: ["admin-users-all"] });
      setApproveModalOpen(false);
      setSelectedApproveUser(null);
    },
    onError: (err) => message.error(err?.response?.data?.message || "Failed"),
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetUserPassword,
    onSuccess: (res) => {
      message.success(res?.message || "Password reset");
      setResetOpen(false);
      setSelectedUser(null);
    },
    onError: (err) =>
      message.error(err?.response?.data?.message || "Reset failed"),
  });

  const declineMutation = useMutation({
    mutationFn: declineUser,
    onSuccess: () => {
      message.success("Declined");
      queryClient.invalidateQueries({ queryKey: ["admin-users-pending"] });
      queryClient.invalidateQueries({ queryKey: ["admin-users-all"] });
    },
    onError: (err) => message.error(err?.response?.data?.message || "Failed"),
  });

  const removeMutation = useMutation({
    mutationFn: removeEmployee,
    onSuccess: () => {
      message.success("Removed");
      queryClient.invalidateQueries({ queryKey: ["admin-users-pending"] });
      queryClient.invalidateQueries({ queryKey: ["admin-users-all"] });
    },
    onError: (err) => message.error(err?.response?.data?.message || "Failed"),
  });

  const handleApproveClick = (user) => {
    setSelectedApproveUser(user);
    setApproveModalOpen(true);
  };

  const handleResetClick = (user) => {
    setSelectedUser(user);
    setResetOpen(true);
  };

  const pendingData = pendingQuery.data || [];
  const allData = allUsersQuery.data || [];
  const tableData = tab === "pending" ? pendingData : allData;

  if (!isAdmin) {
    return (
      <Wrapper>
        <Container>
          <StyledCard style={{ borderRadius: 16 }}>
            <Typography.Title level={4}>Access Denied</Typography.Title>
            <Typography.Text>Only Admin can access this page.</Typography.Text>
          </StyledCard>
        </Container>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Container>
        <StyledCard style={{ borderRadius: 16 }}>
          <TitleWrapper>
            <Typography.Title level={3} style={{ marginTop: 0 }}>
              Admin • User Management
            </Typography.Title>
            <div className="title-subtitle">
              Manage user approvals and permissions
            </div>
          </TitleWrapper>

          <Tabs
            activeKey={tab}
            onChange={setTab}
            items={[
              {
                key: "pending",
                label: `Pending (${pendingData.length})`,
                children: (
                  <UsersTable
                    data={tableData}
                    isLoading={pendingQuery.isLoading}
                    onApprove={handleApproveClick}
                    onDecline={(id) => declineMutation.mutate(id)}
                    onRemove={(id) => removeMutation.mutate(id)}
                    onResetPassword={handleResetClick}
                    loadingApprove={approveMutation.isPending}
                    loadingDecline={declineMutation.isPending}
                    loadingRemove={removeMutation.isPending}
                  />
                ),
              },
              {
                key: "all",
                label: `All Users (${allData.length})`,
                children: (
                  <UsersTable
                    data={tableData}
                    isLoading={allUsersQuery.isLoading}
                    onApprove={handleApproveClick}
                    onDecline={(id) => declineMutation.mutate(id)}
                    onRemove={(id) => removeMutation.mutate(id)}
                    onResetPassword={handleResetClick}
                    loadingApprove={approveMutation.isPending}
                    loadingDecline={declineMutation.isPending}
                    loadingRemove={removeMutation.isPending}
                  />
                ),
              },
            ]}
          />
        </StyledCard>

        <ApproveUserRoleModal
          open={approveModalOpen}
          onClose={() => {
            setApproveModalOpen(false);
            setSelectedApproveUser(null);
          }}
          username={selectedApproveUser?.username}
          loading={approveMutation.isPending}
          onConfirm={(role) => {
            approveMutation.mutate({
              userId: selectedApproveUser.userId,
              role,
            });
          }}
        />

        <ResetUserPasswordModal
          open={resetOpen}
          onClose={() => {
            setResetOpen(false);
            setSelectedUser(null);
          }}
          username={selectedUser?.username}
          loading={resetPasswordMutation.isPending}
          onSubmit={(payload) => {
            resetPasswordMutation.mutate({
              userId: selectedUser?.userId,
              payload,
            });
          }}
        />
      </Container>
    </Wrapper>
  );
}
