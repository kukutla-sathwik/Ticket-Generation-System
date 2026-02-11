import { axiosInstance } from "./axiosInstance";

export const createTicket = async (payload) => {
  const res = await axiosInstance.post("/api/tickets", payload);
  return res.data;
};
