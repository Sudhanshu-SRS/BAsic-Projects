import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-2">
      <div className="text-3xl font-bold">
        <h1>Logo</h1>
      </div>
      <div className="flex gap-6 ">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-yellow-500" : "text-white"
          }
          end
          to={"/main"}
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-yellow-500" : "text-white"
          }
          to={"/main/product"}
        >
          Product
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-yellow-500" : "text-white"
          }
          to={"/main/about"}
        >
          About
        </NavLink>
      </div>

      <div>
        <h1>
          Hey <span className="text-sm text-red-500 font-mono font-bold">Dev</span>
        </h1>
      </div>
    </div>
  );
};

export default Navbar;
