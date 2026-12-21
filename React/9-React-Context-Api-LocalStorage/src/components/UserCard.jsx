const UserCard = ({ user, deleteUser, id,setToggle ,setUpdatedUser}) => {
  const handelDelete = () => {
    deleteUser(id);
  };
  return (
    <div className="p-2 border border-white rounded flex flex-col items-center gap-2 mt-2">
      <div className="h-40 w-40 " >
        <img
          className="h-full w-full rounded overflow-hidden"
          src={user.image}
          alt=""
        />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="font-semibold">{user.name}</h1>
        <p className="text-sm">{user.email}</p>
        <p className="text-sm">{user.phone}</p>
      </div>
      <div className="flex justify-around w-full">
        <button
          className="bg-red-400 px-3 py-2 rounded text-white"
          onClick={handelDelete}
        >
          Delete
        </button>
        <button className="bg-yellow-400 px-3 py-2 rounded text-white" onClick={()=>{setToggle((prev)=>!prev),
          setUpdatedUser(user)}
        }>
          Update
        </button>
      </div>
    </div>
  );
};

export default UserCard;
