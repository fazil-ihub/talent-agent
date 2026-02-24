import axios from "axios";

export const generateAgent = async (payload) => {
  const res = await axios.post("http://localhost:8000/generate", payload);
  return res.data;
};
