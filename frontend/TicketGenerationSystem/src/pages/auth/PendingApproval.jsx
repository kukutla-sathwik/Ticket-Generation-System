import React from "react";
import { Button, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";

export default function PendingApproval() {
  const navigate = useNavigate();

  return (
    <AuthLayout
      title="Pending Approval"
      subtitle="Your account is waiting for admin approval"
    >
      <Typography.Paragraph>
        Thank you for registering. Your account has been submitted for review.
        Admin will approve your access within 24-48 hours.
      </Typography.Paragraph>

      <Typography.Paragraph type="secondary">
        Once approved , you can log in
        immediately.
      </Typography.Paragraph>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "24px",
        }}
      >
        <Button
          type="primary"
          block
          size="large"
          style={{ borderRadius: 8, height: 44, fontWeight: 600 }}
          onClick={() => navigate("/login")}
        >
          Go to Login
        </Button>
        
      </div>
    </AuthLayout>
  );
}
