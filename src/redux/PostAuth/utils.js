import { ApiProvider } from "@reduxjs/toolkit/query/react";
import { API } from "../../config/axiosConfig";
import authSaga from "../auth/saga";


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

export const getPostById = (token,postId) =>{
  return API.get(`/posts/${postId}`,{
  postId,
  headers:{
    Authorization:`Bearer ${token}`
  }

})
}
export const updatePostById = (postId,token,formData) =>{
  return API.put(`/posts/${postId}`,
    formData,{
    headers:{
      Authorization:`Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    }
  }
  )
}


export const addComment = (postId,data,token)=>{

  console.log("postId",postId);
  console.log("data",data)
  console.log("token",token)

  return API.post(`posts/${postId}/comments`,
    data,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }
  )
}