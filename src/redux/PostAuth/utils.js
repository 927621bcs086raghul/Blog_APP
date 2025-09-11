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

export const togglePostPublish = (token, postId) => {
  return API.patch(
    `/posts/${postId}/publish`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};
export const togglePostUnpublish = (token, postId) => {
  return API.patch(
    `/posts/${postId}/unpublish`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const deletePost = (postId) => {
  const token = localStorage.getItem("token");
  return API.delete(`/posts/${postId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createPost = (token, formData) => {
  return API.post("/posts/create", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getPostById = (token, postId) => {
  return API.get(`/posts/${postId}`, {
    postId,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const updatePostById = (postId, token, formData) => {
  return API.put(`/posts/${postId}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const addComment = (postId, data, token) => {
  return API.post(`posts/${postId}/comments`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteComment = (postId, commentId, token) => {
  return API.delete(`posts/${postId}/comments/${commentId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const editComment = (postId, commentId, value, token) => {
  return API.put(
    `posts/${postId}/comments/${commentId}`,
    {
      content: value,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );
};
