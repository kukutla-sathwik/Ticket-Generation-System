import React, { useState } from "react";
import { Button, Modal, Select, Typography } from "antd";

export default function ApproveUserRoleModal({ open, onClose, onConfirm, loading, username }) {
  const [role, setRole] = useState("EMPLOYEE");

  return (
    <Modal open={open} onCancel={onClose} footer={null} centered destroyOnClose>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        Approve User
      </Typography.Title>

      <Typography.Text>
        Select role for <b>{username}</b>
      </Typography.Text>

      <div style={{ marginTop: 12 }}>
        <Select
          value={role}
          onChange={setRole}
          style={{ width: "100%" }}
          options={[
            { value: "EMPLOYEE", label: "Employee" },
            { value: "ADMIN", label: "Admin" },
          ]}
        />
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
        <Button onClick={onClose} style={{ flex: 1 }}>
          Cancel
        </Button>

        <Button
          type="primary"
          loading={loading}
          style={{ flex: 1 }}
          onClick={() => onConfirm(role)}
        >
          Approve
        </Button>
      </div>
    </Modal>
  );
}
