import React from "react";

const UserCard = ({ user, handelDelete, setUpdatUSer, setToggle }) => {
  return (
    <div className="bg-indigo-800 border-none rounded p-2 ">
      <div className="w-40 h-20 border-none rounded overflow-hidden  ">
        <img className="w-full h-full" src={user.image} alt="" />
      </div>
      <div className="font-mono">
        <p>{user.name}</p>
        <p className="text-sm">{user.email}</p>
        <p className="text-sm">{user.phone}</p>
      </div>
      <div className="flex justify-around gap-2">
        <button
          onClick={() => handelDelete(user.id)}
          className="p-2  rounded text-white font-mono bg-red-500"
        >
          Delete
        </button>
        <button
          onClick={() => {
            (setUpdatUSer(user), setToggle((prev) => !prev));
          }}
          className="p-2  rounded text-white font-mono bg-yellow-500"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default UserCard;
