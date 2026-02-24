import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const generateAgent = async (payload) => {
  const res = await axios.post(`${API_URL}/generate`, payload);
  return res.data;
};
