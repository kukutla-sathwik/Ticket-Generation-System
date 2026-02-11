import { axiosInstance } from "./axiosInstance";

export const getMyProfile = async () => {
  const res = await axiosInstance.get("/api/profile/me");
  return res.data;
};

export const updateMyProfile = async (payload) => {
  const res = await axiosInstance.put("/api/profile/me", payload);
  return res.data;
};

export const changeMyPassword = async (payload) => {
  const res = await axiosInstance.patch("/api/profile/me/password", payload);
  return res.data;
};
