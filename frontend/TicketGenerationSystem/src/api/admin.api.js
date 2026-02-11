import { axiosInstance } from "./axiosInstance";

export const fetchAllUsers = async () => {
  const res = await axiosInstance.get("/api/admin/users");
  return res.data;
};

export const fetchPendingUsers = async () => {
  const res = await axiosInstance.get("/api/admin/users/pending");
  return res.data;
};



export const approveUser = async ({ userId, role }) => {
  const res = await axiosInstance.patch(`/api/admin/users/${userId}/approve`, {
    role,
  });
  return res.data;
};


export const declineUser = async (userId) => {
  const res = await axiosInstance.patch(`/api/admin/users/${userId}/decline`);
  return res.data;
};

export const removeEmployee = async (userId) => {
  const res = await axiosInstance.delete(`/api/admin/users/${userId}`);
  return res.data;
};



export const resetUserPassword = async ({ userId, payload }) => {
  const res = await axiosInstance.patch(`/api/admin/users/${userId}/password`, payload);
  return res.data;
};
