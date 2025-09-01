let countDown = document.querySelector(".countDown");
let count = parseInt(countDown.innerText);
let timer;

//Start Button
let start_btn = document
  .querySelector(".start_btn")
  .addEventListener("click", () => {
    timer = setInterval(() => {
      count = count + 1;
      countDown.innerText = `${count}`;
    }, 1000);
  });

//Stop Button
let stop_btn = document
  .querySelector(".stop_btn")
  .addEventListener("click", () => {
    clearInterval(timer);
  });

//Reset Button
let reset_btn = document
  .querySelector(".reset_btn")
  .addEventListener("click", () => {
    countDown.innerText = `${0}`;
    count = 0;
  });

//Get Button
let time_btn = document
  .querySelector(".time_btn")
  .addEventListener("click", () => {
    let text = `The stop time is ${count}`;

    let newNode = document.createElement("p");
    newNode.textContent = `The stop time is ${count}`;

    document.querySelector(".resetValue").appendChild(newNode);
  });

//Clear Button

let clear_btn = document.querySelector(".clear_btn");
let resetValueContainer = document.querySelector(".resetValue");

clear_btn.addEventListener("click", () => {
    resetValueContainer.innerHTML = '';
});