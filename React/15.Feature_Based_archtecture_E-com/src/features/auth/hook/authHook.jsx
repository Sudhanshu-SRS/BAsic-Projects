import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addUser } from "../states/authSlice";
import { loginUserApi } from "../api/authApi";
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


  const handelLogin=async(data)=>{
    let res=await loginUserApi(data)
   dispath(addUser(res))
    reset()
    console.log("Login User",data);
  }


  const handelRegister = (data) => {
    console.log("Handel Register dta->",data);
    dispath(addUser(data))
    reset()
  };

  return { register, handleSubmit, reset, errors, navigate,handelRegister,handelLogin };
};
