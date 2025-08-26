import { call, put, takeLatest } from "redux-saga/effects";
import { getPosts, togglePostPublish, deletePost,createPost,togglePostUnpublish } from "./utils";
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  togglePublishRequest,
  togglePublishFailure,
  togglePublishSuccess,
  toggleUnpublishFailure,
  toggleUnpublishRequest,
  toggleUnpublishSuccess,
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

function* handleTogglePublish(action) {
  const { postId, isPublished} = action.payload;
  const token = localStorage.getItem("token") ;  
  const user = JSON.parse(localStorage.getItem("user"));  
  if(!isPublished){
  try {
    yield call(togglePostPublish,token, postId,isPublished );
    yield put(togglePublishSuccess(action.payload));
    yield put(fetchPostsRequest());
    message.success("Post status published successfully!");
  } catch (error) {
    const errorMsg =
      error?.response?.data?.message || "Failed to publish";
      yield put(togglePublishFailure())
    message.error(errorMsg);
  }}
  else{
    try {
    yield call(togglePostUnpublish,token, postId );
    yield put(toggleUnpublishSuccess(action.payload));
    yield put(fetchPostsRequest());
    message.success("Post status published successfully!");
  } catch (error) {
    const errorMsg =
      error?.response?.data?.message || "Failed to publish";
      yield put(toggleUnpublishFailure())
    message.error(errorMsg);
  }
  }
}

// Root saga
export default function* postsSaga() {
  yield takeLatest(fetchPostsRequest.type, handleFetchPosts);
  yield takeLatest(togglePublishRequest.type, handleTogglePublish);
  yield takeLatest(deletePostRequest.type, handleDeletePost);
  yield takeLatest(createPostRequest.type,handlecreatePost);
}
