import { NavLink } from "react-router";
import { ShoppingCart, Box } from "lucide-react";
const Navbar = () => {
  return (
    <div className="flex items-center  justify-between bg-yellow-600 px-10 py-4 ">
      <h1>Logo</h1>
      <div className="flex items-center gap-10 text-xl ">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-semibold" : "text-gray-200"
          }
          to={"/main"}
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-semibold" : "text-gray-200"
          }
          to={"/main/shop"}
        >
          Shop
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-semibold" : "text-gray-200"
          }
          to={"/main/about"}
        >
          About
        </NavLink>
      </div>
      <div className="flex items-center gap-6">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-semibold" : "text-gray-200"
          }
          to={'/main/cart'}
        >
          <ShoppingCart />
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-semibold" : "text-gray-200"
          }
          to={'/main/order'}
        >
          <Box />
        </NavLink>
        <button className="px-4 py-1 bg-red-700 text-white rounded">
          LOGOUT
        </button>
      </div>
    </div>
  );
};

export default Navbar;
