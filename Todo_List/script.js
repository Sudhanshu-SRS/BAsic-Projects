const inp = document.querySelector(".inp");
const btn = document.querySelector(".addbtn");
const body = document.querySelector("body");

const tasklist = document.createElement("div");

function information() {
  
  if(inp.value===""){
   return inp.placeholder="Enter The Name First Of Task Here"

  }
  body.append(tasklist);
  tasklist.classList.add("tasklist");
  const h3 = document.createElement("h3");
console.dir(inp);
  h3.textContent = inp.value;
  tasklist.append(h3);
  inp.value = "";
}
btn.addEventListener("click", information);
