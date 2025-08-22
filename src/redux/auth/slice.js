import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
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
      state.loading = true; state.error = null;
     },
    registerSuccess: (state, action) => { 
      state.loading = false; 
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    registerFailure: (state, action) => {
      state.loading = false; state.error = action.payload;
     },
     profileUpdateRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    profileUpdateSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload; // updated user data from backend
    },
    profileUpdateFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

  },
});

export const { loginRequest, loginSuccess, loginFailure,clearError,logoutRequest,logoutSuccess,logoutFailure,registerFailure,registerRequest,registerSuccess,profileUpdateFailure,profileUpdateRequest,profileUpdateSuccess } = authSlice.actions;
export default authSlice.reducer;
