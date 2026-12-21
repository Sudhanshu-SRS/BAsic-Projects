import { useState } from "react";
import Navbar from "./components/Navbar";
import RegistrationForm from "./components/RegistrationForm";
import UserCard from "./components/UserCard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [formdata,setFormdata]=useState([])
  const deleteUser=(id)=>{
    setFormdata((perv)=>perv.filter((elem)=>elem.id!==id))
  }
  
  return (
    <div className="h-screen p-2 bg-gray-400">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex gap-4">
        { formdata.map((elem,index)=><UserCard user={elem} key={index} id={index}/>)}
        </div>
      ) : (
        <div className="mt-1 flex  justify-center">
          <RegistrationForm setFormdata={setFormdata} setToggle={setToggle} deleteUser={deleteUser}/>
        </div>
      )}
    </div>
  );
};

export default App;
