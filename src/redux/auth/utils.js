import { API } from "../../config/axiosConfig"
import { useNavigate } from "react-router-dom";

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
export const profileUpdate = async (token, data, navigate) => {
  try {
    const response = await API.put("/user", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    return response.data; // success
  } catch (error) {
    if (error.response?.status === 401) {
      console.error("Unauthorized → Redirecting to signin");
      navigate("/signin"); // 👈 navigate to signin
    }
    throw error;
  }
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