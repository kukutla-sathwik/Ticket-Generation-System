import { axiosInstance } from "./axiosInstance";

export const fetchStatuses = async () => {
  const res = await axiosInstance.get("/api/master/statuses");
  return res.data;
};

export const fetchLabels = async () => {
  const res = await axiosInstance.get("/api/master/labels");
  return res.data;
 
};

export const fetchAssignableUsers = async () => {
  const res = await axiosInstance.get("/api/users/assignable");
  return res.data;
};
