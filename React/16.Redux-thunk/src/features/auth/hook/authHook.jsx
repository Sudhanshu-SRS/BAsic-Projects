import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addUser } from "../states/authSlice";
import { loginUserApi } from "../api/authApi";
import { loginAction } from "../states/authAction";
export const useAuth = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  const navigate = useNavigate();
  const dispath=useDispatch()


  const handelLogin=(data)=>{
   dispath(loginAction(data))
    reset()
    console.log("Login User",data);
  }


  const handelRegister = (data) => {
    console.log("Handel Register dta->",data);
    reset()
  };

  return { register, handleSubmit, reset, errors, navigate,handelRegister,handelLogin };
};
