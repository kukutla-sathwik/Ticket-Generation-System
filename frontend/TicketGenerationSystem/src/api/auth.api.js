import { axiosInstance } from "./axiosInstance";

export const registerUser = async (payload) => {
  const res = await axiosInstance.post("/api/auth/register", payload);
  return res.data;
};

export const loginUser = async (payload) => {
  const res = await axiosInstance.post("/api/auth/login", payload);
  return res.data;
};
