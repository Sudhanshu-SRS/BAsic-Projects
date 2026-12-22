import { useForm } from "react-hook-form";
import { nanoid } from 'nanoid';
const RegistrationForm = ({ setUser,user, setToggle,updateUser }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: updateUser,
  });
  console.log("errors->", errors);
  const handelSubmission = (data) => {
    if(updateUser){
        setUser((perv)=>perv.map((elm)=>elm.id===updateUser.id?{...data,id:elm.id}:elm))
    }
   else{
    let newUser=[...user,{...data,id:nanoid()}]
    localStorage.setItem("users",JSON.stringify(newUser))
    setUser(newUser)
}
    
    setToggle(false);
  };

 


  return (
    <div className="border p-2 w-84 rounded bg-amber-500">
      <h1 className="text-center mb-2 font-bold">Registration Form</h1>
      <form
        onSubmit={handleSubmit(handelSubmission)}
        className="flex flex-col p-2 font-mono gap-2 border rounded bg-amber-200"
      >
        <input
          {...register("name", {
            required: "Name Is Required",
            pattern: {
              value: /^[A-Za-z]+(?: [A-Za-z]+)*$/,
              message: "Enter A Valid Name",
            },
            minLength: {
              value: 2,
              message: "Minimum 2 Words",
            },
          })}
          className="p-1 border-none rounded "
          type="text"
          placeholder="Enter Your Name"
        />
        {errors.name && (
          <p className="text-xs text-red-500">{errors.name.message}</p>
        )}
        <input
          {...register("email", {
            required: "Enter Your name",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Enter A Valid Email",
            },
          })}
          className="p-1 border-none rounded "
          type="text"
          placeholder="Enter Your Email"
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
        <input
          {...register("image", {
            required: "Image Url Is Requires",
            pattern: {
              value: /s/,
              message: "Enter A Valid Url",
            },
          })}
          className="p-1 border-none rounded "
          type="url"
          placeholder="Enter The Link"
        />
        {errors.image && (
          <p className="text-xs text-red-500">{errors.image.message}</p>
        )}
        <input
          {...register("phone", {
            required: "Enter Your Number",
            minLength: {
              value: 10,
              message: "Minimum 10 Digits Are Required",
            },
            maxLength: {
              value: 10,
              message: "Maximum 10 Digits Are Required",
            },
          })}
          className="p-1 border-none rounded "
          type="number"
          placeholder="Enter Your Phone"
        />
        {errors.phone && (
          <p className="text-xs text-red-500">{errors.phone.message}</p>
        )}
        <input
          {...register("password", {
            required: "Please Enter your Password",
            pattern: {
              value:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              message:
                "Password must have 8 characters, uppercase, lowercase, number and special character",
            },
          })}
          className="p-1 border-none rounded "
          type="password"
          placeholder="Enter Your Password"
        />
        {errors.password && (
          <p className="text-xs text-red-500">{errors.password.message}</p>
        )}
        <button className="bg-amber-600  rounded">Create User</button>
      </form>
    </div>
  );
};

export default RegistrationForm;
