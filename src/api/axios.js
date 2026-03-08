import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// ✅ AUTO TOKEN ADD
api.interceptors.request.use((config) => {

  const token = localStorage.getItem("adminToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


// ✅ AUTO ERROR HANDLE
api.interceptors.response.use(
  (response) => response,
  (error) => {

    // backend down
    if (!error.response) {
      alert("Backend server not running!");
    }

    // token expired
    if (error.response?.status === 401) {
      localStorage.removeItem("adminToken");
      window.location.href = "/admin/login";
    }

    return Promise.reject(error);
  }
);

export default api;