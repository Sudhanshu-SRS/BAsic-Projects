import React from "react";

const Login = ({toggle}) => {
  return (
    <div className="bg-white w-90 border-2 p-2 rounded-xl">
      <h3>Login</h3>
      <form action="" className="flex flex-col p-2 gap-2 rounded-xl">
        <input className="text-black rounded-[10px] p-2" type="text" placeholder="Enter Your Email" />
        <input className="text-black rounded-[10px] p-2" type="text" placeholder="Enter Your Password" />
        <button className="bg-blue-500 text-white rounded-2xl p-2">Login</button>
        <p>
          Don't Have An Account ?  <span onClick={()=>{
            toggle(prev=>!prev)}
             } className="text-blue-800">Register</span>
        </p>
      </form>
    </div>
  );
};

export default Login;
