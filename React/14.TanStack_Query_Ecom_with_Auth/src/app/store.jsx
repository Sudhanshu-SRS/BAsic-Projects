import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../features/authSlice"
export const myStore=configureStore({
  reducer:{
    auth:authReducer
  }
})
