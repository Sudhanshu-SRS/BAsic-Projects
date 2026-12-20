import React, { useState } from "react";

const BruteForceForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  return (
    <div className="border-red-800 border-2 p-2 ">
      <h1>Brute-force Form Handeling</h1>
      <form action="" className="flex flex-col gap-4 mt-2">
        <input
          onChange={(e) => {
            console.dir(e.target);
            return setName(e.target.value);
          }}
          type="text"
          placeholder="Enter Your Name"
        />
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Enter Your Email"
        />
        <input
          onChange={(e) => setPass(e.target.value)}
          type="password"
          placeholder="Enter Your Password"
        />
      </form>
      <div>
        <h4>Brute-Force-Name: {name}</h4>
        <h4>Brute-Force-Email: {email}</h4>
        <h4>Brute-Force-Pass: {pass}</h4>
      </div>
    </div>
  );
};

export default BruteForceForm;
