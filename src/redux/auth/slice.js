import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  userProfile: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    loginFailure: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearLoading: (state) => {
      state.loading = false;
    },
    logoutRequest: (state) => {
      state.loading = false;
    },
    logoutSuccess: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
    logoutFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload || "Logout failed";
    },
    registerRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    registerSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.userProfile = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    registerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    profileUpdateRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    profileUpdateSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
    },
    profileUpdateFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    getProfileDetails: (state, action) => {
      state.loading = true;
    },
    getProfileDetailsSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
    },
    getProfileDetailsError: (state, action) => {
      state.loading = false;
    },
  },
});

export const {
  loginRequest,
  clearLoading,
  loginSuccess,
  loginFailure,
  clearError,
  logoutRequest,
  logoutSuccess,
  logoutFailure,
  registerFailure,
  registerRequest,
  registerSuccess,
  profileUpdateFailure,
  profileUpdateRequest,
  profileUpdateSuccess,
  getProfileDetails,
  getProfileDetailsSuccess,
  getProfileDetailsError,
} = authSlice.actions;
export default authSlice.reducer;
