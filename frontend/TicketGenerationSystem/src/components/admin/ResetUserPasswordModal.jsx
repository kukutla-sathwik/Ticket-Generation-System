import React from "react";
import styled from "styled-components";
import { Button, Form, Input, Modal, Typography } from "antd";

const StyledModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 16px;
    padding: 0;
    overflow: hidden;
  }

  .ant-modal-header {
    background: linear-gradient(135deg, #1a1f3a 0%, #0f1628 100%);
    border: none;
    padding: 28px 32px;
    position: relative;
  }

  .ant-modal-title {
    color: white;
    font-size: 20px;
    font-weight: 700;
  }

  .ant-modal-close {
    position: absolute;
    top: 20px;
    right: 20px;
  }

  .ant-modal-close-x {
    color: white;
    font-size: 18px;
    width: 32px;
    height: 32px;
    line-height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      color: #e8e8e8;
    }
  }

  .ant-modal-body {
    background: linear-gradient(135deg, #f5f7fa 0%, #eef2f5 50%, #e8ecf1 100%);
    padding: 32px;
  }
`;

const UserInfo = styled.div`
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
  border-left: 4px solid #4a6fa5;

  .label {
    font-size: 12px;
    color: #999;
    text-transform: uppercase;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .value {
    font-size: 16px;
    font-weight: 600;
    color: #1a1f3a;
  }
`;

const StyledForm = styled(Form)`
  .ant-form-item-label > label {
    font-weight: 600;
    color: #333;
    font-size: 13px;
  }

  .ant-input-password,
  .ant-input {
    border-radius: 10px;
    border: 1.5px solid #ddd;
    background: white;
    transition: all 0.3s ease;

    &:hover {
      border-color: #4a6fa5;
      background: #fff;
    }

    &:focus {
      border-color: #4a6fa5;
      box-shadow: 0 0 0 3px rgba(74, 111, 165, 0.1);
    }

    input {
      &::placeholder {
        color: #aaa;
      }
    }
  }
`;

const ButtonGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 24px;
`;

const SubmitButton = styled(Button)`
  height: 44px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
  background: linear-gradient(135deg, #4a6fa5 0%, #3a5a8f 100%);
  border: none;
  color: white;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(74, 111, 165, 0.3);
    background: linear-gradient(135deg, #3a5a8f 0%, #2a4a7f 100%);
  }

  &:active {
    transform: translateY(0);
  }
`;

const CancelButton = styled(Button)`
  height: 44px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
  background: white;
  border: 1.5px solid #ddd;
  color: #666;
  transition: all 0.3s ease;

  &:hover {
    border-color: #4a6fa5;
    color: #4a6fa5;
    background: #f9fbfd;
  }
`;

export default function ResetUserPasswordModal({
  open,
  onClose,
  onSubmit,
  loading,
  username,
}) {
  const [form] = Form.useForm();

  return (
    <StyledModal
      open={open}
      footer={null}
      onCancel={onClose}
      destroyOnClose
      centered
      width={420}
      title="Reset User Password"
    >
      <UserInfo>
        <div className="label">Username</div>
        <div className="value">{username}</div>
      </UserInfo>

      <StyledForm
        form={form}
        layout="vertical"
        onFinish={(values) => onSubmit(values)}
      >
        <Form.Item
          label="New Password"
          name="newPassword"
          rules={[
            { required: true, message: "New password is required" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password placeholder="Enter new password" />
        </Form.Item>

        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          dependencies={["newPassword"]}
          rules={[
            { required: true, message: "Please confirm your password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match"));
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm new password" />
        </Form.Item>

        <ButtonGroup>
          <SubmitButton type="primary" htmlType="submit" loading={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </SubmitButton>
          <CancelButton onClick={onClose}>Cancel</CancelButton>
        </ButtonGroup>
      </StyledForm>
    </StyledModal>
  );
}
