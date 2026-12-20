import React, { useState } from "react";

const BetterApprochForm = () => {
  let [formdata, setFormdata] = useState({
    names: "",
    email: "",
    pass: "",
  });
  console.log(formdata);
  return (
    <div className="border-amber-300 border-2 p-2">
      <div>
        <h1>Better Form Handeling</h1>
        <form action="" className="flex flex-col gap-4 mt-2">
          <input
            onChange={(e) =>
              setFormdata({ ...formdata, names: e.target.value })
            }
            type="text"
            placeholder="Enter Your Name"
          />
          <input
            onChange={(e) =>
              setFormdata({ ...formdata, email: e.target.value })
            }
            type="text"
            placeholder="Enter Your Email"
          />
          <input
            onChange={(e) => setFormdata({ ...formdata, pass: e.target.value })}
            type="password"
            placeholder="Enter Your Password"
          />
        </form>
      </div>
      <div>
        <h4>Better-approach-Name: {formdata.names}</h4>
        <h4>Better-approach-Email: {formdata.email}</h4>
        <h4>Better-approach-Pass: {formdata.pass}</h4>
      </div>
    </div>
  );
};

export default BetterApprochForm;
