import React, { useMemo, useState, useEffect } from "react";
import { Layout, Menu, Button, Avatar, Typography, Dropdown } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ProfileOutlined,
  SettingOutlined,
  LogoutOutlined,
  PlusCircleOutlined,
  OrderedListOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../../context/AuthContext";

const { Header, Sider, Content } = Layout;

const Shell = styled(Layout)`
  min-height: 100vh;
`;

const HeaderBar = styled(Header)`
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border-bottom: 1px solid #f0f0f0;
`;

const RightBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export default function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 600);

  const location = useLocation();
  const navigate = useNavigate();
  const { role, email, logout } = useAuth();

  
  useEffect(() => {
    const handleResize = () => {
      const isSmallScreen = window.innerWidth < 600;
      setIsMobile(isSmallScreen);
      if (isSmallScreen) {
        setCollapsed(true); 
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const selectedKey = useMemo(() => {
    const path = location.pathname;

    if (path.startsWith("/tickets/create")) return "tickets-create";
    if (path.startsWith("/tickets/my")) return "tickets-my";
    if (path.startsWith("/tickets")) return "tickets-list";
    if (path.startsWith("/admin/users")) return "admin-users";
    if (path.startsWith("/profile")) return "profile";

    return "tickets-list";
  }, [location.pathname]);

  const menuItems = useMemo(() => {
    
    const items = [
      {
        key: "tickets-list",
        icon: <OrderedListOutlined />,
        label: "All Tickets",
        onClick: () => navigate("/tickets"),
      },
    ];

    if (role !== "ADMIN") {
      items.push({
        key: "tickets-my",
        icon: <UserOutlined />,
        label: "My Tickets",
        onClick: () => navigate("/tickets/my"),
      });
    }

    if (role === "ADMIN") {
      items.push({
        key: "tickets-create",
        icon: <PlusCircleOutlined />,
        label: "Create Ticket",
        onClick: () => navigate("/tickets/create"),
      });

      items.push({
        key: "admin-users",
        icon: <TeamOutlined />,
        label: "User Approvals",
        onClick: () => navigate("/admin/users"),
      });
    }

    
    items.push({
      key: "profile",
      icon: <ProfileOutlined />,
      label: "Profile",
      onClick: () => navigate("/profile"),
    });

    return items;
  }, [navigate, role]);

  const userMenu = {
    items: [
      {
        key: "profile",
        icon: <SettingOutlined />,
        label: "Profile",
        onClick: () => navigate("/profile"),
      },
      {
        type: "divider",
      },
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Logout",
        danger: true,
        onClick: () => logout(),
      },
    ],
  };

  return (
    <Shell>
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={240}
        style={{ background: "#111827"  }}
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            paddingLeft: collapsed ? 0 : 16,
            gap: 10,
            color: "white",
            fontWeight: 800,
            fontSize: 16,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {collapsed ? "" : " Ticket System"}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          style={{ background: "#111827", marginTop: 8 }}
        />
      </Sider>

      <Layout>
        <HeaderBar>
          <Button
            type="text"
            onClick={() => setCollapsed((p) => !p)}
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            style={{ fontSize: "16px", width: 64, height: 64 }}
          />

          <RightBox>
            <Dropdown
              menu={userMenu}
              placement="bottomRight"
              trigger={["click"]}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  cursor: "pointer",
                  padding: "0 8px",
                }}
              >
                <Avatar style={{ backgroundColor: "#1677ff" }}>
                  {email?.charAt(0)?.toUpperCase() || "U"}
                </Avatar>

                <div style={{ lineHeight: 1.1 }}>
                  <Typography.Text
                    strong
                    style={{ fontSize: 13, display: "block" }}
                  >
                    {role}
                  </Typography.Text>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {email}
                  </Typography.Text>
                </div>
              </div>
            </Dropdown>
          </RightBox>
        </HeaderBar>

        <Content
          style={{
            padding: 24,
            background: "#f6f7fb",
            minHeight: 280,
            overflowY: "auto",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Shell>
  );
}
