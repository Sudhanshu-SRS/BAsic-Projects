import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center bg-gray-400 p-2 rounded text-white">
      <h1>Logo</h1>
      <div className="flex gap-4 items-center">
        <NavLink to={'/'}>Home</NavLink>
        <NavLink to={'/about'}>About</NavLink>
        <NavLink to={'/contact'}>Contact </NavLink>
       
      </div>
      <button className="bg-blue-400 p-2 rounded">Login</button>
    </div>
  );
};

export default Navbar;
