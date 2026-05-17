import axios from "axios";

const API = axios.create({
  // Gunakan path relatif agar request lewat Vite proxy → tidak ada CORS
  baseURL: "/api",
  headers: {
    Accept: "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;