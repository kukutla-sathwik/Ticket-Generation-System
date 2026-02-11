import React from "react";
import styled from "styled-components";
import { Button, Form, Input, message, Card } from "antd";
import {
  FileTextOutlined,
  SearchOutlined,
  CommentOutlined,
  PaperClipOutlined,
} from "@ant-design/icons";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../api/auth.api";
import { useNavigate, Link } from "react-router-dom";
import AuthNavbar from "../../components/common/AuthNavbar";

const MainWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f5 50%, #e8ecf1 100%);
`;

const PageWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 1024px) {
    display: none;
  }
`;

const LogoText = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #1a1f3a;
  margin: 0;
  line-height: 1.3;
`;

const FeatureBox = styled.div`
  background: linear-gradient(135deg, #1a1f3a 0%, #0f1628 100%);
  border-radius: 24px;
  padding: 40px 32px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(26, 31, 58, 0.3);

  &::before {
    content: "";
    position: absolute;
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    top: -100px;
    right: -100px;
  }

  h2 {
    font-size: 24px;
    margin-bottom: 32px;
    position: relative;
    z-index: 1;
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  position: relative;
  z-index: 1;
`;

const FeatureItem = styled.div`
  text-align: center;

  .icon {
    width: 56px;
    height: 56px;
    background: rgba(255, 255, 255, 0.25);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 12px;
    font-size: 28px;
  }

  .label {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.4;
  }
`;

const RightSection = styled.div`
  display: flex;
  justify-content: center;
`;

const FormCard = styled(Card)`
  width: 100%;
  max-width: 480px;
  border-radius: 24px;
  border: none;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);

  .ant-card-head {
    border: none;
    padding: 32px 32px 24px;
    background: transparent;
  }

  .ant-card-body {
    padding: 0 32px 32px;
  }
`;

const FormTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #1a1f3a;
  margin: 0 0 8px;
  text-align: center;
`;

const FormSubtitle = styled.p`
  font-size: 14px;
  color: #666;
  margin: 0 0 24px;
  text-align: center;
`;

const FormField = styled(Form.Item)`
  margin-bottom: 16px;

  .ant-form-item-label > label {
    font-weight: 600;
    color: #333;
    font-size: 13px;
    margin-bottom: 8px;
  }
`;

const StyledInput = styled(Input)`
  border-radius: 12px;
  font-size: 14px;
  height: 44px;
  border: 1.5px solid #ddd;
  transition: all 0.3s ease;
  background: #f9f9f9;

  &:hover {
    border-color: #4a6fa5;
    background: #fff;
  }

  &:focus {
    border-color: #4a6fa5;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(74, 111, 165, 0.1);
  }

  &::placeholder {
    color: #aaa;
  }
`;

const StyledPasswordInput = styled(Input.Password)`
  border-radius: 12px;
  font-size: 14px;
  height: 44px;
  border: 1.5px solid #ddd;
  transition: all 0.3s ease;
  background: #f9f9f9;

  input {
    background: transparent;
  }

  &:hover {
    border-color: #4a6fa5;
    background: #fff;
  }

  &:focus-within {
    border-color: #4a6fa5;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(74, 111, 165, 0.1);
  }

  .ant-input-password-icon {
    color: #999;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  height: 48px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  border: none;
  background: linear-gradient(135deg, #4a6fa5 0%, #3a5a8f 100%);
  color: white;
  margin-top: 12px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(74, 111, 165, 0.3);
    background: linear-gradient(135deg, #3a5a8f 0%, #2a4a7f 100%);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: #ccc;
    box-shadow: none;
  }
`;

const FooterText = styled.p`
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;

  a {
    color: #4a6fa5;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #3a5a8f;
      text-decoration: underline;
    }
  }
`;

export default function Register() {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      message.success("Registration successful! Please wait for approval.");
      navigate("/pending-approval");
    },
    onError: (err) => {
      const backendMsg = err?.response?.data?.message || "Registration failed";
      message.error(backendMsg);
    },
  });

  const onFinish = (values) => {
    mutate(values);
  };

  return (
    <MainWrapper>
      <AuthNavbar />
      <PageWrapper>
        <Container>
          <LeftSection>
            <LogoText>Ticket Generation System</LogoText>
            <FeatureBox>
              <h2>How can we help with your ticket needs today?</h2>
              <FeatureGrid>
                <FeatureItem>
                  <div className="icon">
                    <FileTextOutlined />
                  </div>
                  <div className="label">Create Tickets</div>
                </FeatureItem>
                <FeatureItem>
                  <div className="icon">
                    <SearchOutlined />
                  </div>
                  <div className="label">Track Status</div>
                </FeatureItem>
                <FeatureItem>
                  <div className="icon">
                    <CommentOutlined />
                  </div>
                  <div className="label">Add Comments</div>
                </FeatureItem>
                <FeatureItem>
                  <div className="icon">
                    <PaperClipOutlined />
                  </div>
                  <div className="label">Attach Files</div>
                </FeatureItem>
              </FeatureGrid>
            </FeatureBox>
          </LeftSection>

          <RightSection>
            <FormCard>
              <FormTitle>Create Account</FormTitle>
              <FormSubtitle>Join us to get started</FormSubtitle>

              <Form layout="vertical" onFinish={onFinish}>
                <FormField
                  label="Username"
                  name="username"
                  rules={[{ required: true, message: "Username is required" }]}
                >
                  <StyledInput placeholder="Choose a username" />
                </FormField>

                <FormField
                  label="Email Address"
                  name="email"
                  rules={[
                    { required: true, message: "Email is required" },
                    { type: "email", message: "Enter a valid email" },
                  ]}
                >
                  <StyledInput placeholder="your@email.com" />
                </FormField>

                <FormField
                  label="Password"
                  name="password"
                  rules={[{ required: true, message: "Password is required" }]}
                >
                  <StyledPasswordInput placeholder="Create a password" />
                </FormField>

                <SubmitButton
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                >
                  {isPending ? "Creating account..." : "Create Account"}
                </SubmitButton>
              </Form>

              <FooterText>
                Already have an account? <Link to="/login">Sign in</Link>
              </FooterText>
            </FormCard>
          </RightSection>
        </Container>
      </PageWrapper>
    </MainWrapper>
  );
}
