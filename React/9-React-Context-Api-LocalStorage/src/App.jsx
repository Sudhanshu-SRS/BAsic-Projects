import { useState } from "react";
import Navbar from "./components/Navbar";
import RegistrationForm from "./components/RegistrationForm";
import UserCard from "./components/UserCard";

const App = () => {
  const [toggle, setToggle] = useState(true);
  const [formdata, setFormdata] = useState(() => {
    return JSON.parse(localStorage.getItem("users"))||[]
  });
  const[updatedUser,setUpdatedUser]=useState(null)


  console.log(formdata);
  const deleteUser = (id) => {
    let filteredUser=formdata.filter((elm,ind)=>ind!=id)
    setFormdata(filteredUser);
    localStorage.setItem("users",JSON.stringify(filteredUser))
  };

  return (
    <div className="h-screen p-2 bg-gray-400">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex gap-4">
          {formdata.map((elem, index) => (
            <UserCard user={elem} key={index} id={index}  deleteUser={deleteUser}   setUpdatedUser={setUpdatedUser} setToggle={setToggle}/>
          ))}
        </div>
      ) : (
        <div className="mt-1 flex  justify-center">
          <RegistrationForm
            users={formdata}
            setFormdata={setFormdata}
            setToggle={setToggle}
           updatedUser={updatedUser}
           
          />
        </div>
      )}
    </div>
  );
};

export default App;
