function saveName() {
  const name = document.getElementById("nameInput").value;
  localStorage.setItem("username", name);
  updateGreeting();
}

function updateGreeting() {
  const name = localStorage.getItem("username");
  if (name) {
    document.getElementById("greeting").innerText = `Hello, ${name}!`;
  }
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value;
  if (task) {
    const li = document.createElement("li");
    li.innerText = task;
    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
  }
}

function switchTheme() {
  document.body.classList.toggle("dark");
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerText = now.toLocaleTimeString();
}

function newQuote() {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Dream big and dare to fail.",
    "Success is not final, failure is not fatal.",
    "You are stronger than you think.",
    "Every moment is a fresh beginning."
  ];
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

// Initialize
updateGreeting();
setInterval(updateClock, 1000);
