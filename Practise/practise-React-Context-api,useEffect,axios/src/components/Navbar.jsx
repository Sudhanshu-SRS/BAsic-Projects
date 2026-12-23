import React, { useContext } from "react";
import { MyShop } from "../context/MyShop";

const Navbar = () => {
  let { setToggle } = useContext(MyShop);
  return (
    <div className="bg-gray-800 flex justify-around items-center border rounded text-white ">
      <div className="w-22 h-22 p-2">
        <img
          className="w-full h-full rounded overflow-hidden"
          src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt=""
        />
      </div>
      <div className="flex gap-2 ">
        <p className="text-sm font-mono cursor-pointer" onClick={()=>setToggle(false)}>Home</p>
        <p className="text-sm font-mono cursor-pointer">ContactUS</p>
        <p
          className="text-sm font-mono cursor-pointer"
          onClick={()=>setToggle((prev)=>!prev)}
        >
          Cart
        </p>
      </div>
      <div>
        <button className="bg-amber-400 p-2 rounded-full cursor-pointer">
          Add Product
        </button>
      </div>
    </div>
  );
};

export default Navbar;
