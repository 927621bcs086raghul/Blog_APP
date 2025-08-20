import { call, put, takeLatest } from "redux-saga/effects";
import { loginUser } from "./utils";
import { loginRequest, loginSuccess, loginFailure } from "./slice";

function* handleLogin(action) {
  try {
    const response = yield call(loginUser, action.payload);
    console.log(response);
    localStorage.setItem("token", response.data.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.data.details));
    
    yield put(loginSuccess({
      token: response.data.data.token,
      user: response.data.data.details
    }));

    action.payload.navigate("/dashboard"); 
  } catch (error) {
    console.log("hi")
     const errorMsg = error?.response?.data?.message || "Login failed";
    
    // Print to console
    console.log("Login error message:", errorMsg);

    // Dispatch failure action
    yield put(loginFailure(errorMsg));
    
  }
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
}
