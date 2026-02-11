import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../components/layout/ProtectedRoute";
import AppLayout from "../components/layout/AppLayout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import PendingApproval from "../pages/auth/PendingApproval";

import TicketListPage from "../pages/tickets/TicketListPage";
import MyTicketPage from "../pages/tickets/MyTicketPage";
import CreateTicketPage from "../pages/tickets/CreateTicketPage";
import TicketDetailsPage from "../pages/tickets/TicketDetailsPage";
import UserApprovalPage from "../pages/admin/UserApprovalPage";
import ProfilePage from "../pages/profile/ProfilePage";
import UserDetails from "../components/admin/UserDetails";

const ProtectedWithLayout = ({ children }) => (
  <ProtectedRoute>
    <AppLayout>{children}</AppLayout>
  </ProtectedRoute>
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/pending-approval" element={<PendingApproval />} />

      <Route
        path="/tickets"
        element={
          <ProtectedWithLayout>
            <TicketListPage />
          </ProtectedWithLayout>
        }
      />

      <Route
        path="/tickets/my"
        element={
          <ProtectedWithLayout>
            <MyTicketPage />
          </ProtectedWithLayout>
        }
      />

      <Route
        path="/tickets/create"
        element={
          <ProtectedWithLayout>
            <CreateTicketPage />
          </ProtectedWithLayout>
        }
      />

      <Route
        path="/tickets/:ticketId"
        element={
          <ProtectedWithLayout>
            <TicketDetailsPage />
          </ProtectedWithLayout>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedWithLayout>
            <UserApprovalPage />
          </ProtectedWithLayout>
        }
      />

      <Route
        path="/admin/users/:id" 
        element={
          <ProtectedWithLayout>
            <UserDetails/>
          </ProtectedWithLayout>
        }
      
      />

      <Route
        path="/profile"
        element={
          <ProtectedWithLayout>
            <ProfilePage />
          </ProtectedWithLayout>
        }
      />

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
