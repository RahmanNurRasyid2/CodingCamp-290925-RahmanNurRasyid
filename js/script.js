const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterSelect = document.getElementById("filter-select");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveData() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos(filter = "all") {
  todoList.innerHTML = "";

  let filtered = todos;
  if (filter === "pending") filtered = todos.filter(t => !t.done);
  if (filter === "done") filtered = todos.filter(t => t.done);

  if (filtered.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="text-center">No tasks found</td></tr>`;
    return;
  }

  filtered.forEach(todo => {
    const index = todos.indexOf(todo);
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="${todo.done ? 'line-through' : ''}">${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.done ? "Done" : "Pending"}</td>
      <td>
        <button onclick="toggleDone(${index})">${todo.done ? "Undo" : "Done"}</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

function addTask() {
  const task = todoInput.value.trim();
  const date = todoDate.value;

  if (!task || !date) {
    alert("Masukan Task Dan Date");
    return;
  }

  todos.push({ task, date, done: false });
  saveData();

  todoInput.value = "";
  todoDate.value = "";
  renderTodos("all");
}

function toggleDone(index) {
  todos[index].done = !todos[index].done;
  saveData();
  renderTodos(filterSelect.value);
}

function deleteTask(index) {
  if (confirm("Are you sure?")) {
    todos.splice(index, 1);
    saveData();
    renderTodos(filterSelect.value);
  }
}

function deleteAll() {
  if (confirm("Delete all tasks?")) {
    todos = [];
    saveData();
    renderTodos();
  }
}

addBtn.addEventListener("click", addTask);
filterSelect.addEventListener("change", e => renderTodos(e.target.value));
deleteAllBtn.addEventListener("click", deleteAll);

renderTodos();
