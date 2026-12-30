import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/states/authSlice'
export const myStore = configureStore({
  reducer: {
    auth:authReducer
  },
});
