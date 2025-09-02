import { call, put, takeLatest } from "redux-saga/effects";
import {
  getPosts,
  togglePostPublish,
  deletePost,
  createPost,
  togglePostUnpublish,
  getPostById,
  updatePostById,
  addComment,
} from "./utils";
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsSuccessForTable,
  fetchPostsFailure,
  fetchPostsRequestForDashboard,
  fetchPostsSuccessForDashBoard,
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
} from "./slice";
import { message } from "antd";

function* handlecreatePost(action) {
  try {
    const token = localStorage.getItem("token");
    const response = yield call(createPost, token, action.payload);
    yield put(createPostSuccess(response.data));
    yield put(fetchPostsRequest({page:1,size:7}));
    message.success("Post created successfully!");
  } catch (error) {
    const errorMsg = error?.response?.data?.message || "Failed to create posts";
    yield put(createPostFailure(errorMsg));
  }
}

function* handleFetchPosts(action) {
  try {
    const response = yield call(getPosts, action.payload);
    yield put(
      fetchPostsSuccessForTable({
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

function* handleFetchPostsForDashBoard(action) {
  try {
    const response = yield call(getPosts, action.payload);
    yield put(
      fetchPostsSuccessForDashBoard({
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
  console.log({ meta });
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
  const { postId, isPublished } = action.payload;
  const token = localStorage.getItem("token");
  // const user = JSON.parse(localStorage.getItem("user"));
  if (!isPublished) {
    try {
      yield call(togglePostPublish, token, postId, isPublished);
      yield put(togglePublishSuccess(action.payload));
      yield put(fetchPostsRequest());
      message.success("Post status published successfully!");
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Failed to publish";
      yield put(togglePublishFailure());
      message.error(errorMsg);
    }
  } else {
    try {
      yield call(togglePostUnpublish, token, postId);
      yield put(toggleUnpublishSuccess(action.payload));
      yield put(fetchPostsRequest());
      message.success("Post status published successfully!");
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Failed to publish";
      yield put(toggleUnpublishFailure());
      message.error(errorMsg);
    }
  }
}
function* handleToggleByIdPublish(action) {
  const { postId, isPublished } = action.payload;
  console.log(isPublished);
  const token = localStorage.getItem("token");
  // const user = JSON.parse(localStorage.getItem("user"));
  if (!isPublished) {
    try {
      const response = yield call(
        togglePostPublish,
        token,
        postId,
        isPublished
      );
      yield put(togglePublishByIdSuccess(action.payload));
      yield put(fetchPostByIdSuccess(response.data.data));

      message.success("Post status published successfully!");
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Failed to publish";
      yield put(togglePublishByIdFailure(action.payload));
      message.error(errorMsg);
    }
  } else {
    try {
      const response = yield call(togglePostUnpublish, token, postId);
      yield put(toggleUnpublishByIdSuccess(action.payload));
      yield put(fetchPostByIdSuccess(response.data.data));

      message.success("Post status Unpublished successfully!");
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Failed to publish";
      yield put(toggleUnpublishByIdFailure());
      message.error(errorMsg);
    }
  }
}

function* handlePostById(action) {
  const token = localStorage.getItem("token");
  const { postId } = action.payload;

  try {
    const response = yield call(getPostById, token, postId);
    yield put(fetchPostByIdSuccess(response.data.data));
  } catch (error) {
    yield put(fetchPostByIdFailure(action.payload));
    const errorMsg = error?.response?.data?.message || "Failed to publish";
    message.error(errorMsg);
  }
}
function* handleFetchPostForContent(action) {
  const token = localStorage.getItem("token");
  const postId = action.payload;
  console.log("postId", postId);

  try {
    const response = yield call(getPostById, token, postId);
    yield put(fetchPostByIdSuccessForcontent(response.data));
  } catch (error) {
    yield put(fetchPostByIdFailure(action.payload));
    const errorMsg = error?.response?.data?.message || "Failed to publish";
    message.error(errorMsg);
  }
}

function* handlePostUpdate(action) {
  const token = localStorage.getItem("token");
  const { postId, data } = action.payload;

  try {
    const responce = yield call(updatePostById, postId, token, data);
    console.log(responce.data.data);
    yield put(togglePublishByIdSuccess(responce.data));
  } catch (error) {
    yield put(UpdatePostFailure(action.payload));
    const errorMsg = error?.response?.data?.message || "Failed to publish";
    message.error(errorMsg);
  }
}

function* handleAddComment(action) {
  const token = localStorage.getItem("token");
 
  console.log("action:",action) 
  console.log("action.payload",action.payload.postId)
  try {
    const response = yield call(addComment,action.payload.postId,{content:action.payload.content},token);
    yield put(addCommentSuccess(response));
  } catch(error) {
    yield put(addCommentFialure(error));
    const errorMsg = error?.response?.data?.message || "Failed to publish";
    message.error(errorMsg);
  }
}

// Root saga
export default function* postsSaga() {
  yield takeLatest(fetchPostsRequest.type, handleFetchPosts);
  yield takeLatest(togglePublishRequest.type, handleTogglePublish);
  yield takeLatest(deletePostRequest.type, handleDeletePost);
  yield takeLatest(createPostRequest.type, handlecreatePost);
  yield takeLatest(fetchPostByIdRequest.type, handlePostById);
  yield takeLatest(UpdatePostRequest.type, handlePostUpdate);
  yield takeLatest(togglePublishByIdRequest.type, handleToggleByIdPublish);
  yield takeLatest(fetchPostByIdRequestForcontent.type,handleFetchPostForContent);
  yield takeLatest(fetchPostsRequestForDashboard.type,handleFetchPostsForDashBoard);
  yield takeLatest(addCommentRequest.type,handleAddComment);
}
