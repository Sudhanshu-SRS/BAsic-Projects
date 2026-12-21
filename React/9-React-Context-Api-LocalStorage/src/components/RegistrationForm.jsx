import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";

const RegistrationForm = ({ setFormdata, setToggle, users, updatedUser }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: updatedUser,
  });
  const formdat = (data) => {
    if (updatedUser) {
      setFormdata((prev) =>
        prev.map((val) =>
          val.id === updatedUser.id ? { ...data, id: updatedUser.id } : val,
        ),
      );
    }

   else {let arr = [...users, { ...data, id: nanoid() }];
    setFormdata(arr);
    localStorage.setItem("users", JSON.stringify(arr));}
    reset();
    setToggle((perv) => !perv);
  };

  return (
    <div className="flex flex-col gap-2 p-2 border w-fit rounded items-center">
      <h1>Registration Form </h1>

      <form
        onSubmit={handleSubmit(formdat)}
        className="flex flex-col p-2 gap-2"
      >
        <input
          {...register("name", {
            required: "Name is Required",
            pattern: {
              value: /^\S.*$/,
              message: "No Blanck Spaces Allowed",
            },
          })}
          className="p-2 rounded border "
          type="text"
          placeholder="Enter Name"
        />
        {errors.name && <p className="text-red-400">{errors.name.message}</p>}
        <input
          {...register("Phone", {
            required: "Enter A Valid Phone Number",
            minLength: {
              value: 10,
              message: "Minimum 10 Digits Are Required",
            },
            maxLength: {
              value: 10,
              message: "Maximum 10 Digits Are Required",
            },
          })}
          className="p-2 rounded border "
          type="text"
          placeholder="Enter Phone"
        />
        {errors.Phone && <p className="text-red-500">{errors.Phone.message}</p>}
        <input
          {...register("email", {
            required: "Please Enter Your Email",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please Enter A Valid Email",
            },
          })}
          className="p-2 rounded border "
          type="text"
          placeholder="Enter Email"
        />
        {errors.email && <p className="text-red-400">{errors.email.message}</p>}
        <input
          {...register("image", { required: "Image Url is Required" })}
          className="p-2 rounded border "
          type="text"
          placeholder="Enter Image Url"
        />
        {errors.image && <p className="text-red-400">{errors.image.message}</p>}
        <button className="bg-amber-300 rounded font-semibold">Add User</button>
      </form>
    </div>
  );
};

export default RegistrationForm;
