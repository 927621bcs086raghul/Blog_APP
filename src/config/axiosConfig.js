import axios from "axios";

export const API = axios.create({
  baseURL: "https://interns-mini-project.onrender.com/api/v1",
  headers: { 
    "Content-Type": "application/json" },
});
