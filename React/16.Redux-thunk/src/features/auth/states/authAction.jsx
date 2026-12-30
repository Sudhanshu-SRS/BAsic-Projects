import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../../config/api";
import { toast } from "react-toastify";

export const loginAction = createAsyncThunk(
  "/auth/login",
  async (credentails, thunkApi) => {
    try {
      const res = await api.post("/auth/login", credentails);
      localStorage.setItem("accessToken", res.data.accessToken);
      toast.success("LogIn User");
      console.log(res.data);
      return res.data;
    } catch (error) {
      toast.error("Login Failed")
      thunkApi.rejectWithValue("Login Failed ");
    }
  },
);

export const hydrateUserAction = createAsyncThunk(
  "auth/hydrate",
  async (_, thunkApi) => {
    let token = localStorage.getItem("accessToken");
    try {
      const res = await api.get("auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("Logged In Succesfully");
      return res.data;
    } catch (error) {
      toast.error("Unauthorize User ");
      thunkApi.rejectWithValue("Unauthorize User");
    }
  },
);
