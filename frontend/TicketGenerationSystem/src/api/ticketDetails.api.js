import { axiosInstance } from "./axiosInstance";

// ✅ GET Ticket Details
export const getTicketDetails = async (ticketId) => {
  const res = await axiosInstance.get(`/api/tickets/${ticketId}`);
  return res.data;
};

// ✅ ADD Comment
export const addTicketComment = async ({ ticketId, contentHtml }) => {
  const res = await axiosInstance.post(`/api/tickets/${ticketId}/comments`, {
    contentHtml,
  });
  return res.data;
};

// ✅ UPDATE Status
export const updateTicketStatus = async ({ ticketId, statusId }) => {
  const res = await axiosInstance.patch(`/api/tickets/${ticketId}/status`, {
    statusId,
  });
  return res.data;
};
