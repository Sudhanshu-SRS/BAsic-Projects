import React, { useState } from "react";
import { useRef } from "react";
const StaticRef = () => {
  console.log("app rendering");
  const formRef = useRef({});

  const [formdata, setFormdata] = useState({});
  console.log(formdata);
  const handelsubmit = (e) => {
    e.preventDefault();
    let dataObj = {
      productname: formRef.current.ProductN.value,
      discription: formRef.current.discription.value,
      price: formRef.current.price.value,
      selectedCat: formRef.current.cat.value,
    };

    setFormdata(dataObj);
  };

  return (
    <div className="w-50  bg-white p-2 flex flex-col gap-2 ">
      <h1>Products:</h1>
      <form className="flex flex-col p-2 gap-2 border rounded  " onSubmit={handelsubmit}>
        <input
          ref={(e) => (formRef.current.ProductN = e)}
          className="p-2 border rounded"
          type="text"
          placeholder="Product Name"
        />
        <input
          ref={(e) => (formRef.current.discription = e)}
          className="p-2 border rounded"
          type="text"
          placeholder="Discription"
        />
        <input
          className="p-2 border rounded"
          type="text"
          placeholder="Price"
          ref={(e) => (formRef.current.price = e)}
        />
        <span>Select A category :</span>
        <select
          className="p-2 border rounded"
          ref={(e) => (formRef.current.cat = e)}
        >
          <option value="Mens">Mens</option>
          <option value="Women">Women</option>
          <option value="Children">children</option>
        </select>
        <button
         
          className="bg-blue-400 text-white border rounded p-1 "
        >
          ADD Products
        </button>
      </form>
      <div className="p-2 border-blue-600  border rounded">
        <h1>{formdata.productname}</h1>
        <h1>{formdata.discription}</h1>
        <h1>{formdata.price}</h1>
        <p>{formdata.selectedCat}</p>
      </div>
    </div>
  );
};

export default StaticRef;
