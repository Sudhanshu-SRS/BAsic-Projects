import React, { use, useState } from "react";
import Navbar from "./components/Navbar";
import RegistrationForm from "./components/RegistrationForm";
import UserCard from "./components/UserCard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("users") )|| [],
  );

  const handelDelete = (id) => {
    
    let updatedUser = user.filter((elm) => elm.id !== id);
    localStorage.setItem("users",JSON.stringify(updatedUser))
    setUser(updatedUser);
    
  };
 const[updateUser,setUpdatUSer]=useState(null)

  console.log("App USers->", user);

  return (
    <div className="h-screen bg-gray-400">
      <div className="p-2">
        <Navbar setToggle={setToggle} />
      </div>
      {toggle ? (
        <div className="flex p-2 justify-center gap-2">
          <RegistrationForm
            setUser={setUser}
            user={user}
            setToggle={setToggle}
            updateUser={updateUser}
          />
        </div>
      ) : (
        <div className="flex flex-wrap gap-4 p-2">
          {user.map((elm, ind) => 
            <UserCard
              user={elm}
              key={ind}
              handelDelete={handelDelete}
              setUpdatUSer={setUpdatUSer}
              setToggle={setToggle}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default App;
