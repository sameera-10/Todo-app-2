// Select elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// Load todos from localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Render todos
function renderTodos() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.textContent = todo;

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit';
    editBtn.onclick = () => editTodo(index);

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete';
    delBtn.onclick = () => deleteTodo(index);

    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

// Add todo
function addTodo() {
  const value = input.value.trim();
  if (value) {
    todos.push(value);
    input.value = '';
    saveTodos();
    renderTodos();
  }
}

// Edit todo
function editTodo(index) {
  const newTask = prompt('Edit task:', todos[index]);
  if (newTask !== null && newTask.trim() !== '') {
    todos[index] = newTask.trim();
    saveTodos();
    renderTodos();
  }
}

// Delete todo
function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

// Save to localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Event listeners
addBtn.addEventListener('click', addTodo);
window.addEventListener('load', renderTodos);