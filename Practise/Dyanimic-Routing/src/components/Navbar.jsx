import { NavLink, useNavigate } from "react-router"


const Navbar = () => {
let navigateByUser=useNavigate()
  return (

    <div className="flex justify-between items-center bg-gray-600 p-2">

      <h1>logo</h1>
      <div className="flex gap-4 items-center">
       {/* ! This was created using NavLink */}
        <NavLink to={"/"} >Home</NavLink>
        <NavLink to={"/about"} >About</NavLink>
        <NavLink to={"/cart"}>Cart</NavLink>

        {/* note: This was created using useNavigate() hook */}
        <button className="bg-amber-200 p-2 rounded" onClick={()=>{navigateByUser("/navigate")}}>useNavigate() </button>
      </div>

      <button className="bg-amber-400 p-2 rounded">Add Product</button>
    </div>
  )
}

export default Navbar
