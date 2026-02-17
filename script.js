const list = document.getElementById("taskList");

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push(li.textContent);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(task => createTask(task));
}

function createTask(text) {
  const li = document.createElement("li");
  li.textContent = text;

  li.onclick = () => {
    li.remove();
    saveTasks();
  };

  list.appendChild(li);
}

function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();
  if (!value) return;

  createTask(value);
  input.value = "";
  saveTasks();
}

loadTasks();
