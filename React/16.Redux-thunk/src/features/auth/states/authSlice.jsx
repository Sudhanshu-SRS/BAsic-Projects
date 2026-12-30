import { createSlice } from "@reduxjs/toolkit";
import {  hydrateUserAction, loginAction } from "./authAction";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticate: false,
    isLoading: false,
  },
  // reducers: {
  //   // addUser: (state, action) => {
  //   //   state.user = action.payload;
  //   //   state.isAuthenticate = true;
  //   // },
  //   // removeUser: (state) => {
  //   //   ((state.user = null), (state.isAuthenticate = false));
  //   // },
  // },
  extraReducers: (builder) => {
    return builder
      .addCase(loginAction.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(loginAction.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(loginAction.rejected, (state, action) => {
        state.isLoading = false;
      })
      .addCase(hydrateUserAction.pending, (state, action) => {
        state.isLoading=true
      })
      .addCase(hydrateUserAction.fulfilled, (state, action) => {
        state.user=action.payload
        state.isLoading=false
      })
      .addCase(hydrateUserAction.rejected, (state, action) => {
         state.isLoading=false
      });
  },
});

export const { addUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
