import { ApiProvider } from "@reduxjs/toolkit/query/react";
import { API } from "../../config/axiosConfig";


export const getPosts = (params) => {
  const token = localStorage.getItem("token");
  return API.get("/posts", {
    params,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const togglePostPublish = (token,postId ,isPublished) => {
  return API.patch(
    `/posts/${postId}/publish`,{
      is_published: !isPublished, 
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
export const togglePostUnpublish = (token,postId) =>{
  return API.patch(
    `/posts/${postId}/unpublish`,{},{
      headers:{
        Authorization: `Bearer ${token}`,
      }
    }
  )
}

export const deletePost = (postId) => {
  const token = localStorage.getItem("token");
  return API.delete(`/posts/${postId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createPost = (token,formData) =>{
  return API.post("/posts/create",formData,{
    headers:{
      Authorization:`Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  }

  )
}
