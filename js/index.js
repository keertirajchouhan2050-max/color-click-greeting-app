// Select Color Boxes

const red = document.getElementById("red");
const blue = document.getElementById("blue");
const green = document.getElementById("green");
const yellow = document.getElementById("yellow");

// Red box

red.addEventListener("click", function () {
  red.style.backgroundColor = "red";
  red.style.color = "white";
});

// Blue box

blue.addEventListener("click", function () {
  blue.style.backgroundColor = "blue";
  blue.style.color = "white";
});

// Green box

green.addEventListener("click", function () {
  green.style.backgroundColor = "green";
  green.style.color = "white";
});

// yellow box

yellow.addEventListener("click", function () {
  yellow.style.backgroundColor = "yellow";
  yellow.style.color = "white";
});

// Select Input and Button

const nameInput = document.getElementById("name");
const greetButton = document.getElementById("greet");
const greeting = document.getElementById("Greeting");

// Greet Button

greetButton.addEventListener("click", function () {
  const userName = nameInput.value.trim();
  if (userName === "") {
   greeting.textContent="Hello,${userName}";
  } else {
    greeting.textContent = "Hello  " + userName;
  }
});


