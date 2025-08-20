import { API } from "../../config/axiosConfig"

export const registerUser = (data) => API.post("/auth/signup", data);

export const loginUser = (data) => API.post("/auth/login", data);