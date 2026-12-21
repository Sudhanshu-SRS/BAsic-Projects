import React from "react";
import {useForm} from 'react-hook-form'
import Register from './../../../6-React-SLU/src/components/Register';
const ReactHookForms = () => {
 const {register,handleSubmit,reset,formState:{errors}}=useForm();
console.log("React hook Form Rendering...");

const datahandelinng=(data)=>{
    console.log(data);
    reset()
}
  return (
    <div className="bg-white w-50 border rounded p-2">
      <h1>React-Hook-Form</h1>
      <form className="flex flex-col p-2 gap-2" onSubmit={handleSubmit(datahandelinng)}>
        <input
        {...register('Product Name')}
          type="text"
          className="p-2 border rounded "
          placeholder="Product Name"
        />
        <input
        {...register("Pdisc")}
          type="text"
          className="p-2 border rounded "
          placeholder="Product Discription"
        />
        <input
        {...register("Price")}
          type="text"
          className="p-2 border rounded "
          placeholder="Price"
        />
        <button className="bg-amber-300 border rounded ">Add Product</button>
      </form>
    </div>
  );
};

export default ReactHookForms;
