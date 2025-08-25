import axios from "axios";

export const API = axios.create({
  baseURL: "https://interns-mini-project.onrender.com/api/v1",
  headers: { 
    "Content-Type": "application/json" },
    
});
API.interceptors.response.use(
  (response) => {
    // If response is successful, just return it
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {

      console.log("Unauthorized! Logging out...");

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/signin";
    }
    return Promise.reject(error);
  }
);