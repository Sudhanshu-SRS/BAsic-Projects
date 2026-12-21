const Navbar = ({setToggle}) => {
  return (
    <div className="flex bg-gray-600 justify-between p-3  ">
      <div className="w-12  rounded-full overflow-hidden">
        <img
          src="https://plus.unsplash.com/premium_photo-1796769740856-83e3501e3eca?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt=""
        />
      </div>
      <div className="flex items-center gap-5 text-white">
        <p>Home</p>
        <p>About</p>
        <p>Contact US</p>
      </div>
      <button onClick={()=>setToggle(prev=>!prev)} className=" bg-blue-300 rounded-2xl px-2 py-3 text-black cursor-pointer ">
        Create User
      </button>
    </div>
  );
};

export default Navbar;
