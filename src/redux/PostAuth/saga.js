import { call, put, takeLatest } from "redux-saga/effects";
import { getPosts, togglePostPublish, deletePost,createPost } from "./utils";
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  togglePublishRequest,
  deletePostRequest,
  createPostFailure,
  createPostSuccess,
  createPostRequest,
} from "./slice";
import { message } from "antd";

function* handlecreatePost(action){
  try{
const token = localStorage.getItem("token") ;   
const response = yield call(createPost,token,action.payload);
    yield put(createPostSuccess(response.data));

  }
  catch(error){
    const errorMsg = error?.response?.data?.message || "Failed to create posts";
    yield put(createPostFailure(errorMsg));
  }
}


function* handleFetchPosts(action) {
  try {
    const response = yield call(getPosts, action.payload);
    yield put(
      fetchPostsSuccess({
        posts: response.data.data,
        meta: response.data.meta,
      })
    );
  } catch (error) {
    const errorMsg = error?.response?.data?.message || "Failed to fetch posts";
    yield put(fetchPostsFailure(errorMsg));
    message.error(errorMsg);
  }
}

function* handleTogglePublish(action) {
  const { postId, isPublished, meta } = action.payload;
  try {
    yield call(togglePostPublish, postId, isPublished);
    yield put(fetchPostsRequest(meta));
    message.success("Post status updated successfully!");
  } catch (error) {
    const errorMsg =
      error?.response?.data?.message || "Failed to toggle post status";
    message.error(errorMsg);
  }
}

function* handleDeletePost(action) {
  const { postId, meta } = action.payload;
  try {
    yield call(deletePost, postId);
    yield put(fetchPostsRequest(meta));
    message.success("Post deleted successfully!");
  } catch (error) {
    const errorMsg = error?.response?.data?.message || "Failed to delete post";
    message.error(errorMsg);
  }
}

// Root saga
export default function* postsSaga() {
  yield takeLatest(fetchPostsRequest.type, handleFetchPosts);
  yield takeLatest(togglePublishRequest.type, handleTogglePublish);
  yield takeLatest(deletePostRequest.type, handleDeletePost);
  yield takeLatest(createPostRequest.type,handlecreatePost);
}
