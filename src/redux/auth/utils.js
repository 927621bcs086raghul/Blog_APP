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
// export const profileUpdate = async (token, data) => {
//   const formData = new FormData();
//   formData.append("first_name", data.first_name);
//   formData.append("last_name", data.last_name);

//   if (data.img_url) {
//     // Convert file → base64
//     const base64String = await new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onloadend = () => resolve(reader.result.split(",")[1]);
//       reader.onerror = reject;
//       reader.readAsDataURL(data.img_url);
//     });

//     // Wrap in $binary and append
//     formData.append(
//       "img_url",
//       JSON.stringify({ $binary: { base64: base64String, subType: "00" } })
//     );
//   }

//   // Send API request
//   const response = await API.put("/user", formData, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "multipart/form-data",
//     },
//   });

//   return response;
// };
export const profileUpdate = (token, data) => {
  return API.put("/user", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data", 
    },
  });
};