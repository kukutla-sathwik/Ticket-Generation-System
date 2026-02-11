import React, { useState } from "react";
import { Button, Image, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { uploadToCloudinary } from "../../utils/cloudinaryUpload";

export default function ProfileAvatarUpload({ value, onChange }) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file) => {
    try {
      setUploading(true);
      const url = await uploadToCloudinary(file);
      onChange(url);
      message.success("Display picture uploaded");
    } catch (err) {
      console.error(err);
      message.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Image
        src={
          value ||
          "https://commons.wikimedia.org/wiki/File:Profile_avatar_placeholder_large.png"
        }
        width={110}
        height={110}
        style={{ borderRadius: 16, objectFit: "cover" }}
        preview={false}
      />

      <Upload
        beforeUpload={(file) => {
          handleUpload(file);
          return false;
        }}
        showUploadList={false}
      >
        <Button icon={<UploadOutlined />} loading={uploading}>
          Upload Picture
        </Button>
      </Upload>
    </div>
  );
}
