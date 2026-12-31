
import axios from "axios";

const API_URL =
  process.env.REACT_APP_API_URL ||
  "https://realsms-backend.onrender.com";

const accszoneApi = axios.create({
  baseURL: `${API_URL}/api/accszone`,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach the logged-in user's token automatically.
accszoneApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default accszoneApi;
