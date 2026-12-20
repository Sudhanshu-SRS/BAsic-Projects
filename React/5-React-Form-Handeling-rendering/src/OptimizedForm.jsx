import React, { useState } from "react";
import { __values } from "@tailwindcss/oxide-wasm32-wasi/node_modules/tslib/tslib.es6.js";

const OptimizedForm = () => {
  let [formdata, setFormdat] = useState({
    names: "",
    email: "",
    pass: "",
  });

  const handelChnage = (e) => {
    setFormdat({ ...formdata, [e.target.name]: e.target.value });
  };

  return (
    <div className="border-green-300 border-2 p-2">
      <h1>Optimized Form Handeling</h1>
      <form action="" className="flex flex-col gap-4 mt-2">
        <input
          onChange={handelChnage}
          type="text"
          placeholder="Enter Your Name"
          name="names"
        />
        <input
          onChange={handelChnage}
          type="text"
          placeholder="Enter Your Email"
          name="email"
        />
        <input
          onChange={handelChnage}
          type="password"
          placeholder="Enter Your Password"
          name="pass"
        />
      </form>
      <div>
        <h4>optimized-form-Name: {formdata.names}</h4>
        <h4>optimized-form-Email: {formdata.email}</h4>
        <h4>optimized-form-Pass: {formdata.pass}</h4>
      </div>
    </div>
  );
};

export default OptimizedForm;
