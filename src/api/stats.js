import axios from "./axios";

export const getLiveStats = async () => {
  const res = await axios.get("/stats");
  return res.data;
};