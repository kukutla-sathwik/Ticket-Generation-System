import React from "react";
import { Tag } from "antd";

export default function UserStatusTag({ status }) {
  if (status === "PENDING") return <Tag color="gold">PENDING</Tag>;
  if (status === "ACCEPTED") return <Tag color="green">ACCEPTED</Tag>;
  if (status === "DECLINED") return <Tag color="red">DECLINED</Tag>;
  

  return <Tag>{status}</Tag>;
}
