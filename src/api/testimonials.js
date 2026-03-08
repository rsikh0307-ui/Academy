import axios from "./axios";

export const getTestimonials = async () => {
  const res = await axios.get("/testimonials");
  return res.data;
};