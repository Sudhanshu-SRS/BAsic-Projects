import { NavLink } from "react-router";
const Navbar = () => {
  return (
    <div className="border-r border-gray-600 flex flex-col justify-between p-2 ">
      <div className="flex flex-col gap-10">
        <h1 className="text-3xl font-semibold">Logo</h1>
      <div className="flex flex-col gap-6  ml-5 ">
        <NavLink
          className={({isActive}) => (isActive ? "text-red-500 font-semibold  border-gray-400 border-b" : "text-black border-b border-gray-400")}
          to={"/main"}
          end
        >
          Home
        </NavLink>
        <NavLink
          className={({isActive}) => (isActive ? "text-red-500 font-semibold  border-gray-400 border-b" : "text-black border-b border-gray-400")}
          to={"/main/product"}
        >
          Product
        </NavLink>
        <NavLink
          className={({isActive}) => (isActive ? "text-red-500 font-semibold  border-gray-400 border-b" : "text-black border-b border-gray-400")}
          to={"/main/user"}
        >
          User
        </NavLink>
      </div>
      </div>

      <button className="bg-red-500 py-2 rounded text-white"> Logout</button>
    </div>
  );
};

export default Navbar;
