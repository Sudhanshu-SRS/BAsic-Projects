import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import UserCards from "./components/UserCards";
// import Register from './components/Register'

const App = () => {

  const [toggle,setToggle]=useState(true)
  const [user,setUsers]=useState([])
  console.log(user);
  return (
    <div className="h-screen  bg-gray-400">
      <Register toggle={setToggle} setU={setUsers}/>
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start mt-5">
        {user.map((elm) => (
          <UserCards key={elm.id} users={elm} />
        ))}
      </div>
    </div>
  );
};

export default App;
