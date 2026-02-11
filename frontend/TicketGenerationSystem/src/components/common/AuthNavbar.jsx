import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const NavbarWrapper = styled.div`
  background: #ffffff;
  padding: 16px 40px;
  border-bottom: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const NavbarContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 20px;
  font-weight: 700;
  color: #001529;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s ease;

  &:hover {
    color: #5b78a7;
  }

  .logo-icon {
    font-size: 24px;
  }
`;

export default function AuthNavbar() {
  return (
    <NavbarWrapper>
      <NavbarContent>
        <Logo to="/">
          <span className="logo-icon"></span>
          <span>Ticket System</span>
        </Logo>
      </NavbarContent>
    </NavbarWrapper>
  );
}
