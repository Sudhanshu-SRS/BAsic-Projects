import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Myshop } from "../context/Myshop";

const Login = () => {
  let navigate = useNavigate();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  let { registratedUser, setRegistratedUser, loginUser, setLoginUser } =
    useContext(Myshop);
  const LoginHandel = (data) => {
   let user=registratedUser.find((elm)=>{return elm.Email===data.UName && elm.Password===data.UPassword})
   console.log(user);
   if(user){
    localStorage.setItem("UserL",JSON.stringify(user))
    setLoginUser(user)
    reset()
    navigate("/main")
   }
   else{
    alert("Username Or Password Not Match")
   }

  };


  return (
    <div className="flex justify-center items-center h-screen font-mono ">
      <div className="flex flex-col   border rounded p-4 gap-4">
        <h1 className="text-center font-bold text-xl ">Login</h1>
        <form
          onSubmit={handleSubmit(LoginHandel)}
          className="flex flex-col p-2 gap-4"
        >
          <label>Email :</label>
          <input
            {...register("UName", {
              required: "Email is Required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                message: "Please Enter A valid Email",
              },
            })}
            className="p-2 border rounded text-center"
            type="text"
            placeholder="Enter Your Email"
          />
          {errors.UName && (
            <p className="text-sm text-red-600">{errors.UName.message}</p>
          )}
          <label>Password :</label>
          <input
            {...register("UPassword", {
              required: "Password Is Required",
              minLength: {
                value: 6,
                message: "Minimun Length Is 6",
              },
              maxLength: {
                value: 15,
                message: "Maximum Length Id 15",
              },
            })}
            className="p-2 border rounded text-center"
            type="password"
            placeholder="Enter Your Password"
          />
          {errors.UPassword && (
            <p className="text-sm text-red-600">{errors.UPassword.message}</p>
          )}
          <button className="bg-blue-400 rounded-xl text-white p-2">
            Login
          </button>
        </form>
        <div>
          <div>
            <span>Don't Have An Account ? </span>
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/registration")}
            >
              Register
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
