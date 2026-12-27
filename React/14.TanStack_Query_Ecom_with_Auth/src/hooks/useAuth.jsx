import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../features/authSlice";
import { Navigate } from "react-router";

export const useAuth = () => {
  const [registerUser, setRegisterUser] = useState(
    JSON.parse(localStorage.getItem("RegisterU")) || [],
  );
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const handelLogin = (data) => {
    let LoginUser = registerUser.find(
      (elm) => elm.email === data.email && elm.password === data.password,
    );
    console.log("LoginUser->", LoginUser);
    if (!LoginUser) {
      alert("Unathorize User");
    }
    localStorage.setItem("LoggedInU", JSON.stringify(LoginUser));
   dispatch(addUser(LoginUser));
    console.log("Login Data:", data);
    reset()
  };

  const handelRegister = (data) => {
    let RegisterU = [...registerUser, data];
    localStorage.setItem("RegisterU", JSON.stringify(RegisterU));

    setRegisterUser(RegisterU);
    console.log("Register Data:", data);
    reset();
  };

  return {
    register,
    handleSubmit,
    reset,
    errors,
    handelLogin,
    handelRegister,
  };
};
