import axios from "axios";

export const API = axios.create({
  baseURL: "https://interns-mini-project.onrender.com/api/v1",
  headers: { 
    "Content-Type": "application/json" },
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = "/signin"; // 👈 force redirect (works outside React)
    }
    return Promise.reject(error);
  }
);