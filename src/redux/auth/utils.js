import { API } from "../../config/axiosConfig"

export const registerUser = (data) => API.post("/auth/signup", data);

export const loginUser = (data) => API.post("/auth/login", data);

export const logoutUser = (token) => {
  return API.get("/auth/logout",{
   headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });
};
export const profileUpdate = (token, data) => {
  return API.put("/user", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data", 
    },
    withCredentials: true,
  });
};
export const currentProfile = (token) =>{
  return API.get("/user",
    {
      headers:{
        Authorization: `Bearer ${token}`,
      }
    }
  )
}