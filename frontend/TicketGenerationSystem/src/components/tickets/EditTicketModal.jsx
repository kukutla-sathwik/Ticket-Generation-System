import React, { useEffect } from "react";
import { Button, Form, Input, Modal, Select } from "antd";

export default function EditTicketModal({
  open,
  onClose,
  ticket,
  labels,
  assignableUsers,
  onSubmit,
  loading,
}) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open && ticket) {
      form.setFieldsValue({
        title: ticket.title,
        description: ticket.description,
        labelId: ticket.labelId,
        assignedTo: ticket.assignedToId,
      });
    } else if (!open) {
      form.resetFields();
    }
  }, [ticket, form, open]);

  return (
    <Modal
      open={open}
      title="Edit Ticket"
      onCancel={onClose}
      footer={null}
      destroyOnClose
      centered
      forceRender
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => {
          onSubmit(values);
        }}
      >
        <Form.Item
          label="Title"
          name="title"
          rules={[{ required: true, message: "Title required" }]}
        >
          <Input placeholder="Enter ticket title" />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: "Description required" }]}
        >
          <Input.TextArea rows={4} placeholder="Enter detailed description" />
        </Form.Item>

        <Form.Item
          label="Label"
          name="labelId"
          rules={[{ required: true, message: "Please select a label" }]}
        >
          <Select
            placeholder="Select label"
            options={(labels || []).map((l) => ({
              value: l.id, // Changed from l.labelId
              label: l.name, // Changed from l.labelName
            }))}
          />
        </Form.Item>

        <Form.Item
          label="Assigned To"
          name="assignedTo"
          rules={[{ required: true, message: "Please select an assignee" }]}
        >
          <Select
            placeholder="Select employee"
            showSearch
            optionFilterProp="label"
            options={(assignableUsers || []).map((u) => ({
              value: u.userId,
              label: u.username,
            }))}
          />
        </Form.Item>

        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <Button onClick={onClose} style={{ flex: 1 }}>
            Cancel
          </Button>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            style={{ flex: 1 }}
          >
            Save Changes
          </Button>
        </div>
      </Form>
    </Modal>
  );
}
