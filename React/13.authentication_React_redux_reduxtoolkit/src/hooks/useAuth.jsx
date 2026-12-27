import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../feature/authSlice";

export const useAuth = () => {
  let navigate = useNavigate();
  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("UserR"))||[]);
  const dispatch=useDispatch()
console.log(users);
  const handelRegister = (data) => {
    let arr = [...users, data];
    localStorage.setItem("UserR",JSON.stringify(arr))
    dispatch(addUser(data))
    setUsers[arr];

  };
  const handelLogin = (data) => {
    console.log(data);
    let user=users.find((val)=>val.email===data.email&&val.password===data.password)
    console.log(user);
    if(!user){
      alert("Invalid Creditials")
      return
    }
    localStorage.setItem("LoginU",JSON.stringify(user))
    dispatch(addUser(user))
  };

  return {
    navigate,
    register,
    handleSubmit,
    errors,
    handelLogin,
    handelRegister,
    users,
    setUsers,

  };
};
