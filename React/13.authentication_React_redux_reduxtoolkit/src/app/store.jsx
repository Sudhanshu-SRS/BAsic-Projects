import {configureStore} from "@reduxjs/toolkit"
import authReducer from '../feature/authSlice'
export const myStore=configureStore({
  reducer:{
    auth:authReducer
  }
})
