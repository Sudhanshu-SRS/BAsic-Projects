const game = document.querySelector(".game");
const heading = document.querySelector(".Heading");
const gameborder = document.querySelector(".gameborder");
const box = document.querySelector(".box");
const startBtn = document.querySelector(".Startbtn");
let count = 10;

function generateBox() {
  let maxX = gameborder.clientWidth - box.offsetWidth;
  let maxY = gameborder.clientHeight - box.offsetHeight;

  let x = Math.floor(Math.random() * (maxX + 1));
  let y = Math.floor(Math.random() * (maxY + 1));

  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
}
function gamekhel() {
  const timer = setInterval(() => {
   generateBox()

    heading.innerText = count;
     count--;
   


    if (count < 0) {
      heading.innerText = "Game Over";
      clearInterval(timer);
    }
  }, 1000);
}
startBtn.addEventListener("click",gamekhel)
