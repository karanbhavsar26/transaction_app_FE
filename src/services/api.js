import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const createIncoming = async (data) => {
  try {
    const res = await API.post("/transactions/incoming", data);
    return res.data;
  } catch (err) {
    throw err.response?.data?.error?.message || "Something went wrong";
  }
};

export const createOutgoing = async (data) => {
  try {
    const res = await API.post("/transactions/outgoing", data);
    return res.data;
  } catch (err) {
    throw err.response?.data?.error?.message || "Something went wrong";
  }
};

export const getUnmatched = async (page, limit) => {
  const res = await API.get(
    `/transactions/unmatched?page=${page}&limit=${limit}`
  );
  return res.data;
};