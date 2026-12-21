import React, { useState } from 'react'

const Register = ({toggle,setU}) => {


   const[formdata,setformdata]=useState({
    names:"",
    email:"",
    pass:"",
    img:""
   })
   

   const acceptChnage=(e)=>{
    setformdata({...formdata,[e.target.name]:e.target.value})
   }
  
   const handelsubmit=(e)=>{
    e.preventDefault()
    setU((prev)=>[...prev,formdata])
    setformdata({
      names:"",
      email:"",
      pass:"",
      img:""
    })
   }

  return (
    <div className="bg-white w-90 border-2 p-2 rounded-xl">
      <h3>Register</h3>
      <form onSubmit={handelsubmit} className="flex flex-col p-2 gap-2 rounded-xl">
        <input onChange={acceptChnage} value={formdata.names}  required name="names" className="text-black rounded-[10px] p-2" type="text" placeholder="Enter Your Name" />
        <input onChange={acceptChnage} value={formdata.email} required name="email" className="text-black rounded-[10px] p-2" type="text" placeholder="Enter Your Email" />
        <input onChange={acceptChnage} value={formdata.pass} required type="password" name="pass" className="text-black rounded-[10px] p-2"  placeholder="Enter Your Password" />
         <input onChange={acceptChnage} value={formdata.img} required type="url" name="img" className="text-black rounded-[10px] p-2"  placeholder="Enter Your Url" />
        <button  className="bg-blue-500 text-white rounded-2xl p-2">Register</button>
        <p>
          Have An Account ?  <span onClick={()=>toggle(prev=>!prev)}className="text-blue-800">Login Here</span>
        </p>
      </form>
    </div>
  );
}

export default Register