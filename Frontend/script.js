
const API_URL = `${API_BASE_URL}/api/todos`; // API_BASE_URL comes from config.js

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const count = document.getElementById("count");
const message = document.getElementById("message");

// GET: Load all todos from MongoDB
async function getTodos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load todos");
        }

        const todos = await response.json();

        displayTodos(todos);

    } catch (error) {
        showMessage("Cannot connect to server. Please try again.");
        console.error(error);
    }
}

// Display todos
function displayTodos(todos) {
    todoList.innerHTML = "";

    count.textContent = `${todos.length} ${todos.length === 1 ? "task" : "tasks"}`;

    if (todos.length === 0) {
        todoList.innerHTML =
            '<li class="empty-message">No tasks yet. Add your first task!</li>';
        return;
    }

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = "todo-item";

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            updateTodo(todo._id, {
                completed: checkbox.checked
            });
        });

        // Task title
        const title = document.createElement("span");
        title.className = "todo-title";

        if (todo.completed) {
            title.classList.add("completed");
        }

        title.textContent = todo.title;

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTodo(todo._id);
        });

        li.appendChild(checkbox);
        li.appendChild(title);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });
}

// POST: Add a new todo
async function addTodo(title) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        todoInput.value = "";
        showMessage("Task added successfully!", true);

        getTodos();

    } catch (error) {
        showMessage("Cannot add task. Please try again.");
        console.error(error);
    }
}

// PUT: Update a todo
async function updateTodo(id, data) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        getTodos();

    } catch (error) {
        showMessage("Cannot update task.");
        console.error(error);
        getTodos();
    }
}

// DELETE: Remove a todo
async function deleteTodo(id) {
    const confirmed = confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        showMessage("Task deleted successfully!", true);
        getTodos();

    } catch (error) {
        showMessage("Cannot delete task.");
        console.error(error);
    }
}

// Show messages
function showMessage(text, success = false) {
    message.textContent = text;
    message.style.color = success ? "green" : "#e53935";
}

// Handle form submission
todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = todoInput.value.trim();

    if (title === "") {
        showMessage("Please enter a task.");
        return;
    }

    addTodo(title);
});

// Load tasks when page opens
getTodos();
