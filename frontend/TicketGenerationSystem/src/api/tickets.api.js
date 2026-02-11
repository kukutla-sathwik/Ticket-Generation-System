import { axiosInstance } from "./axiosInstance";


export const fetchTickets = async (params = {}) => {
  const res = await axiosInstance.get("/api/tickets", { params });
  return res.data;
};



export const updateTicket = async ({ ticketId, payload }) => {
  const res = await axiosInstance.put(`/api/tickets/${ticketId}`, payload);
  return res.data;
};

export const deleteTicket = async (ticketId) => {
  const res = await axiosInstance.delete(`/api/tickets/${ticketId}`);
  return res.data;
};


export const fetchMyTickets = async (params) => {
  const res = await axiosInstance.get("/api/tickets/my", { params });
  return res.data;
};