import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Button, Card, Divider, Form, message, Spin, Typography } from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  changeMyPassword,
  getMyProfile,
  updateMyProfile,
} from "../../api/profile.api";
import ProfileForm from "../../components/profile/ProfileForm";
import ChangePasswordModal from "../../components/profile/ChangePasswordModal";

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
  max-width: 900px;
  margin: 0 auto;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export default function ProfilePage() {
  const queryClient = useQueryClient();
  const [form] = Form.useForm();

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["my-profile"],
    queryFn: getMyProfile,
  });

  useEffect(() => {
    if (!data) return;

    form.setFieldsValue({
      username: data.username || "",
      firstName: data.firstName || "",
      lastName: data.lastName || "",
      phoneNumber: data.phoneNumber || "",
      bio: data.bio || "",
      displayPictureUrl: data.displayPictureUrl || "",
    });
  }, [data, form]);

  const updateMutation = useMutation({
    mutationFn: updateMyProfile,
    onSuccess: () => {
      message.success("Profile updated ");
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
    },
    onError: (err) => {
      message.error(err?.response?.data?.message || "Update failed ");
    },
  });

  const changePasswordMutation = useMutation({
    mutationFn: changeMyPassword,
    onSuccess: (res) => {
      message.success(res?.message || "Password updated ");
      setPasswordModalOpen(false);
    },
    onError: (err) => {
      message.error(
        err?.response?.data?.message || "Password update failed ",
      );
    },
  });

  if (isLoading) {
    return (
      <Wrapper>
        <Container>
          <Card style={{ borderRadius: 16 }}>
            <Spin /> Loading profile...
          </Card>
        </Container>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Container>
        <Card style={{ borderRadius: 16 }}>
          <TopRow>
            <div>
              <Typography.Title level={3} style={{ marginTop: 0 }}>
                My Profile
              </Typography.Title>
              <Typography.Text type="secondary">
                Manage your personal details and password
              </Typography.Text>
            </div>

            <Button
              onClick={() => setPasswordModalOpen(true)}
              style={{ borderRadius: 12, height: 40 }}
            >
              Reset Password
            </Button>
          </TopRow>

          <Divider />

          <ProfileForm
            form={form}
            saving={updateMutation.isPending}
            onSave={() => updateMutation.mutate(form.getFieldsValue())}
          />
        </Card>

        <ChangePasswordModal
          open={passwordModalOpen}
          onClose={() => setPasswordModalOpen(false)}
          loading={changePasswordMutation.isPending}
          onSubmit={(values) => changePasswordMutation.mutate(values)}
        />
      </Container>
    </Wrapper>
  );
}
