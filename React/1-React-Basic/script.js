import React from "react";
const body = document.querySelector("body");
const h1 = document.createElement("h1");
h1.innerText = "I am H1 From Real Dom";
body.append(h1);
console.log(h1);
console.log(React);

const rh2 = React.createElement(
  "h1",
  null,
  React.createElement("p", null, "hey its me h2 from react"),
);


let RealDomEle=document.body.querySelector(".root")
let ReactRender=ReactDOM.createRoot(RealDomEle).render(rh2)

console.log(rh2);
