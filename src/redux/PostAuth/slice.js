import { createSlice } from "@reduxjs/toolkit";

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    loading: false,
    error: null,
    meta: {},
  },
  reducers: {
    fetchPostsRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostsSuccess: (state, action) => {
      state.loading = false;
      state.posts = action.payload.posts;
      state.meta = action.payload.meta;
    },
    fetchPostsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    togglePublishRequest: (state, action) => {},
    deletePostRequest: (state, action) => {},
  },
});

export const {
  fetchPostsRequest,  fetchPostsSuccess,  fetchPostsFailure,  togglePublishRequest,  deletePostRequest,} = postsSlice.actions;

export default postsSlice.reducer;
