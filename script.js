// Select elements
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Add task
addBtn.addEventListener("click", () => {
  const task = input.value.trim();
  if (task !== "") {
    createTodo(task);
    input.value = "";
    saveTasks();
  }
});

// Create todo item
function createTodo(task, isCompleted = false) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const span = document.createElement("span");
  span.textContent = task;
  if (isCompleted) span.classList.add("completed");

  // Toggle complete on click
  span.addEventListener("click", () => {
    span.classList.toggle("completed");
    saveTasks();
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑";
  delBtn.className = "delete-btn";
  delBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  todoList.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll(".todo-item span").forEach(span => {
    tasks.push({ text: span.textContent, completed: span.classList.contains("completed") });
  });
  localStorage.setItem("todos", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("todos")) || [];
  tasks.forEach(t => createTodo(t.text, t.completed));
}

loadTasks();

function createTodo(task, isCompleted = false) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const span = document.createElement("span");
  span.textContent = task;
  if (isCompleted) span.classList.add("completed");

  // Toggle complete on click
  span.addEventListener("click", () => {
    span.classList.toggle("completed");
    saveTasks();
  });

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️ Edit";
  editBtn.className = "edit-btn";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask.trim();
      saveTasks();
    }
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑 Delete";
  delBtn.className = "delete-btn";
  delBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(delBtn);
  todoList.appendChild(li);
}

