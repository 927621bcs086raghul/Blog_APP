import { createSlice } from "@reduxjs/toolkit";

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    loading: false,
    singlePost: [],
    comment: [],
    postsForTable:[],
    defaultpost:false,
    defaultPostId: 0,
    error: null,
    meta: {},
    total: 0,
  },
  reducers: {
    fetchPostsRequest: (state, action) => {
      state.loading = true;
      state.error = null;
      
    },
    fetchPostsRequestForDashboard: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostsSuccessForDashBoard: (state, action) => {
      state.loading = false;
      const { posts, meta, page } = action.payload;

      if (page === 1) {
        // state.posts = posts; // first page → reset
        state.posts = [...posts]; 
      } else {
        state.posts = [...state.posts, ...posts]; // append
      }
      console.log(posts[0].id);
      state.defaultPostId = posts[0].id;
      state.meta = meta;
      state.total = meta.total;
      state.defaultpost=false;

    },
    fetchPostsSuccess: (state, action) => {
      state.loading = false;
      state.posts = action.payload.posts;
      state.meta = action.payload.meta;
   
      {console.log(state.meta)}
      {console.log(state.posts)}
    },
    fetchPostsSuccessForTable: (state, action) => {
      state.loading = false;
      state.posts = action.payload.posts;
      state.meta = action.payload.meta;
      state.postsForTable = action.payload.posts;

    },

    fetchPostsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    togglePublishRequest: (state, action) => {
      state.loading = true;
    },
    resetPosts: (state) => {
      state.posts = [];
      state.total = 0;
    },
    togglePublishSuccess: (state, action) => {
      state.loading = false;
    },
    togglePublishFailure: (state, action) => {
      state.loading = false;
    },
    toggleUnpublishRequest: (state, action) => {
      state.loading = true;
    },
    toggleUnpublishSuccess: (state, action) => {
      state.loading = false;
    },
    toggleUnpublishFailure: (state, action) => {
      state.loading = false;
      state.error = state.payload;
    },
    deletePostRequest: (state, action) => {},
    createPostRequest: (state, action) => {
      state.loading = true;
    },
    createPostSuccess: (state, action) => {
      state.loading = false;
    },
    createPostFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchPostByIdRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostByIdSuccess: (state, action) => {
      state.loading = false;
      state.posts = action.payload;
      state.singlePost = action.payload;
    },
    fetchPostByIdFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    UpdatePostRequest: (state) => {
      state.loading = true;
    },
    UpdatePostSuccess: (state, action) => {
      state.loading = false;
      state.posts = action.payload;
    },
    UpdatePostFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    togglePublishByIdRequest: (state, action) => {
      state.loading = true;
    },
    togglePublishByIdSuccess: (state, action) => {
      state.loading = false;
      state.posts = action.payload;
    },
    togglePublishByIdFailure: (state, action) => {
      state.loading = false;
    },
    toggleUnpublishByIdRequest: (state, action) => {
      state.loading = true;
    },
    toggleUnpublishByIdSuccess: (state, action) => {
      state.loading = false;
    },
    toggleUnpublishByIdFailure: (state, action) => {
      state.loading = false;
      state.error = state.payload;
    },
    toggleUnpublishByIdRequest: (state, action) => {
      state.loading = true;
    },
    toggleUnpublishByIdSuccess: (state, action) => {
      state.loading = false;
    },
    toggleUnpublishByIdFailure: (state, action) => {
      state.loading = false;
      state.error = state.payload;
    },
    fetchPostByIdRequestForcontent: (state, action) => {
      state.loading = true;
    },
    fetchPostByIdSuccessForcontent: (state, action) => {
      state.loading = false;
      state.singlePost = action.payload;
    },
    fetchPostByIdFailureForcontent: (state, action) => {
      state.loading = false;
    },
    addCommentRequest: (state, action) => {},
    addCommentSuccess: (state, action) => {
      debugger
      state.comment = action.payload.data;
    },
    addCommentFialure: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsSuccessForTable,
  fetchPostsFailure,
  resetPosts,
  fetchPostsRequestForDashboard,
  fetchPostsSuccessForDashBoard,
  togglePublishSuccess,
  togglePublishRequest,
  togglePublishFailure,
  toggleUnpublishFailure,
  toggleUnpublishRequest,
  toggleUnpublishSuccess,
  deletePostRequest,
  createPostFailure,
  createPostRequest,
  createPostSuccess,
  fetchPostByIdFailure,
  fetchPostByIdRequest,
  fetchPostByIdSuccess,
  UpdatePostFailure,
  UpdatePostRequest,
  UpdatePostSuccess,
  togglePublishByIdFailure,
  togglePublishByIdRequest,
  togglePublishByIdSuccess,
  toggleUnpublishByIdFailure,
  toggleUnpublishByIdRequest,
  toggleUnpublishByIdSuccess,
  fetchPostByIdFailureForcontent,
  fetchPostByIdSuccessForcontent,
  fetchPostByIdRequestForcontent,
  addCommentFialure,
  addCommentRequest,
  addCommentSuccess,
} = postsSlice.actions;

export default postsSlice.reducer;
