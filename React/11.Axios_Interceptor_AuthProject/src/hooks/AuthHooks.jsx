import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Myshop } from '../context/Myshop';


const AuthHooks = () => {
  let navigate = useNavigate();
 let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  let { registratedUser, setRegistratedUser, loginUser, setLoginUser } =
    useContext(Myshop);


  //Login Logic
    const LoginHandel = (data) => {
   let user=registratedUser.find((elm)=>{return elm.Email===data.UName && elm.Password===data.UPassword})
   console.log(user);
   if(user){
    localStorage.setItem("UserL",JSON.stringify(user))
    setLoginUser(user)
    reset()
    navigate("/main")
   }
   else{
    alert("Username Or Password Not Match")
   }

  };
 //Registration
 const RegistrationSubmit = (data) => {
    let User = [...registratedUser, data];
    localStorage.setItem("UserR", JSON.stringify(User));
    setRegistratedUser(User);
    setLoginUser(data);
    reset();
  };





  return (
{
  register,handleSubmit,errors,registratedUser,setRegistratedUser,loginUser,setLoginUser,LoginHandel,RegistrationSubmit
}
  )
}

export default AuthHooks
