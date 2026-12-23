const Navbar = ({ setToggle }) => {
  return (
    <div className="flex p-2 h-18 justify-around border rounded text-white bg-black">
      <div className="w-12  rounded overflow-hidden">
        <img
          className="w-full h-full"
          src="https://media.istockphoto.com/id/2252991939/photo/electronic-quantum-computer-microchip-with-glowing-heart-symbol.jpg?s=1024x1024&w=is&k=20&c=KK1rKTxzuPJ_tImBYtOkoc5maZ_wQJGFOwb8cq8SumA="
          alt=""
        />
      </div>
      <div className="flex items-center gap-4 font-semibold">
        <p>Home</p>
        <p>About</p>
        <p>Contact US</p>
      </div>

      <button
        className="bg-blue-500 px-2  py-0.5 rounded-full font-bold"
        onClick={() => {
          setToggle((perv) => !perv);
        }}
      >
        ADD User
      </button>
    </div>
  );
};

export default Navbar;
