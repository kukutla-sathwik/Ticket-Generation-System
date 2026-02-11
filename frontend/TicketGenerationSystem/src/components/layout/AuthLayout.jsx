import React from "react";
import styled from "styled-components";
import { Card, Typography } from "antd";

const Wrapper = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 16px;
  background: linear-gradient(135deg, #fff7f0, #ffffff);
`;

const AuthCard = styled(Card)`
  width: 100%;
  max-width: 420px;
  border-radius: 18px;
  border: none;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
`;

export default function AuthLayout({ title, subtitle, children }) {
  console.log(title)
  return (
    <Wrapper>
      <AuthCard>
        <Typography.Title level={3} style={{ marginBottom: 4 }}>
          {title}
        </Typography.Title>

        {subtitle ? (
          <Typography.Text type="secondary">{subtitle}</Typography.Text>
        ) : null}

        <div style={{ marginTop: 18 }}>{children}</div>
      </AuthCard>
    </Wrapper>
  );
}
