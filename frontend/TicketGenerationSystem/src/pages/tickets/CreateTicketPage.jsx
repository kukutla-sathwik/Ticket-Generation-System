import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { Button, Card, Form, Input, Select, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchLabels } from "../../api/master.api";
import { createTicket } from "../../api/tickets.create.api";
import { uploadToCloudinary } from "../../utils/cloudinaryUpload";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../api/axiosInstance";
import { jwtDecode } from "jwt-decode"; // Fixed: Named import for v4.0+

const Wrapper = styled.div`
  min-height: 100vh;
  padding: 16px;
  background: linear-gradient(135deg, #fff7f0, #ffffff);

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Header = styled.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export default function CreateTicketPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;
  const role = decoded?.role;

  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);

  const { data: labels } = useQuery({
    queryKey: ["master-labels"],
    queryFn: fetchLabels,
    staleTime: 60 * 1000,
  });
  console.log(labels);

  const { data: assignableUsers, isLoading: usersLoading } = useQuery({
    queryKey: ["assignable-users"],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/users/assignable");
      return res.data;
    },
    staleTime: 30 * 1000,
  });

  const labelOptions = useMemo(
    () => (labels || []).map((l) => ({ value: l.id, label: l.name })),
    [labels],
  );
  const userOptions = useMemo(
    () =>
      (assignableUsers || []).map((u) => ({
        value: u.userId,
        label: u.username,
      })),
    [assignableUsers],
  );

  const { mutate, isPending } = useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      message.success("Ticket created successfully ");
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      navigate("/tickets");
    },
    onError: (err) => {
      message.error(err?.response?.data?.message || "Ticket creation failed");
    },
  });

  // Auto-upload function used inside onFinish
  const performUploads = async () => {
    if (fileList.length === 0) return [];

    setUploading(true);
    try {
      const urls = [];
      for (const file of fileList) {
        const url = await uploadToCloudinary(file.originFileObj);
        urls.push(url);
      }
      return urls;
    } catch (error) {
      message.error("File upload failed. Please try again.");
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const onFinish = async (values) => {
    try {
      let attachmentUrls = [];

      // Trigger Cloudinary upload automatically if files exist
      if (fileList.length > 0) {
        attachmentUrls = await performUploads();
      }

      mutate({
        title: values.title,
        description: values.description,
        labelId: values.labelId,
        assignedToId: values.assignedToId,
        attachmentUrls,
      });
    } catch (err) {
      console.error("Submission error:", err);
    }
  };

  if (role !== "ADMIN") {
    return (
      <Wrapper>
        <Container>
          <Card>
            <h3>Access Denied </h3>
            <Button onClick={() => navigate("/tickets")}>Back</Button>
          </Card>
        </Container>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Container>
        <Header>
          <h2 style={{ margin: 0 }}>Create Ticket</h2>
          <Button onClick={() => navigate("/tickets")}>Back</Button>
        </Header>

        <Card style={{ borderRadius: 16 }}>
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item label="Title" name="title" rules={[{ required: true }]}>
              <Input placeholder="Enter ticket title" />
            </Form.Item>

            <Form.Item
              label="Description"
              name="description"
              rules={[{ required: true }]}
            >
              <Input.TextArea rows={5} placeholder="Enter ticket description" />
            </Form.Item>

            <Form.Item
              label="Label"
              name="labelId"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select label" options={labelOptions} />
            </Form.Item>

            <Form.Item
              label="Assign To"
              name="assignedToId"
              rules={[{ required: true }]}
            >
              <Select
                placeholder="Select employee"
                options={userOptions}
                loading={usersLoading}
              />
            </Form.Item>

            <Form.Item label="Attachments (Auto-uploads on Submit)">
              <Upload
                multiple
                fileList={fileList}
                beforeUpload={() => false}
                onChange={({ fileList }) => setFileList(fileList)}
              >
                <Button icon={<UploadOutlined />}>Select Files</Button>
              </Upload>
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={isPending || uploading} // Shows loading for both steps
              style={{ borderRadius: 12, height: 42, marginTop: 10 }}
            >
              {uploading ? "Uploading Files..." : "Create Ticket"}
            </Button>
          </Form>
        </Card>
      </Container>
    </Wrapper>
  );
}
