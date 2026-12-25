import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Myshop } from "../context/Myshop";
import { useNavigate } from "react-router";

const Registration = () => {
  let { registratedUser, setRegistratedUser, loginUser, setLoginUser } =
    useContext(Myshop);
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onchange",
  });
  const formSubmit = (data) => {
    let User = [...registratedUser, data];
    localStorage.setItem("UserR", JSON.stringify(User));
    setRegistratedUser(User);
    setLoginUser(data);
    reset();
  };

  let navigate = useNavigate();
  return (
    <div className="flex justify-center items-center h-screen font-mono max-w-screen">
      <div className="flex flex-col   border rounded p-4 gap-4 w-95">
        <h1 className="text-center font-bold text-xl ">Registration</h1>
        <form
          onSubmit={handleSubmit(formSubmit)}
          className="flex flex-col p-2 gap-4"
        >
          <label>UserName :</label>
          <input
            {...register("Name", {
              required: "Enter Your name",
              pattern: {
                value: /^[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/,
                message: "Empty String Not Allowed ",
              },
            })}
            className="p-2 border rounded text-center"
            type="text"
            placeholder="Enter Your Name"
          />
          {errors.Name && (
            <p className="text-red-600 text-sm ">{errors.Name.message}</p>
          )}
          <label>Email :</label>
          <input
            {...register("Email", {
              required: "Enter A Valid Email",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Email Not Valid ",
              },
            })}
            className="p-2 border rounded text-center"
            type="text"
            placeholder="Enter Your Email"
          />
          {errors.Email && (
            <p className="text-sm text-red-600">{errors.Email.message}</p>
          )}
          <label>Password :</label>
          <input
            {...register("Password", {
              required: "Enter The Password",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message: "PassWord Not Valid",
              },
            })}
            className="p-2 border rounded text-center"
            type="text"
            placeholder="Enter Your Password"
          />
          {errors.Password && (
            <p className="text-sm text-red-600">{errors.Password.message}</p>
          )}
          <button className="bg-blue-400 rounded-xl text-white p-2">
            Register
          </button>
        </form>
        <div>
          <div>
            <span> Have An Account ? </span>
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Login
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
