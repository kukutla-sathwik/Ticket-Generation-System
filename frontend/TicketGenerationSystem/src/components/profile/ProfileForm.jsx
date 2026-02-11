import React from "react";
import styled from "styled-components";
import { Button, Form, Input, Typography } from "antd";
import ProfileAvatarUpload from "./ProfileAvatarUpload";

const FormWrapper = styled.div`
  width: 100%;
`;

const StyledForm = styled(Form)`
  width: 100%;
`;

const SaveButton = styled(Button)`
  border-radius: 12px;
  height: 42px;

  @media (max-width: 400px) {
    width: 100%;
  }
`;

export default function ProfileForm({ form, onSave, saving }) {
  return (
    <FormWrapper>
      <StyledForm form={form} layout="vertical" onFinish={onSave}>
        <Typography.Title level={4} style={{ marginTop: 0 }}>
          Profile Details
        </Typography.Title>

        <Form.Item name="displayPictureUrl" label="Display Picture">
          <ProfileAvatarUpload
            value={form.getFieldValue("displayPictureUrl")}
            onChange={(url) => form.setFieldValue("displayPictureUrl", url)}
          />
        </Form.Item>

        <Form.Item
          name="username"
          label="Username"
          rules={[
            { required: true, message: "Username is required" },
            { min: 3, message: "Min 3 characters" },
          ]}
        >
          <Input placeholder="Enter username" />
        </Form.Item>

        <Form.Item name="firstName" label="First Name">
          <Input placeholder="Enter first name" />
        </Form.Item>

        <Form.Item name="lastName" label="Last Name">
          <Input placeholder="Enter last name" />
        </Form.Item>

        <Form.Item
          name="phoneNumber"
          label="Phone Number"
          rules={[
            {
              pattern: /^[0-9]{10}$/,
              message: "Phone must be 10 digits",
            },
          ]}
        >
          <Input placeholder="Enter 10-digit phone number" maxLength={10} />
        </Form.Item>

        <Form.Item name="bio" label="Bio">
          <Input.TextArea rows={3} placeholder="Write your bio..." />
        </Form.Item>

        <SaveButton type="primary" htmlType="submit" loading={saving}>
          Save Profile
        </SaveButton>
      </StyledForm>
    </FormWrapper>
  );
}
