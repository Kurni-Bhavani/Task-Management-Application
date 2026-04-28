const API = "http://localhost:5000/api";

// REGISTER
async function register() {
  await fetch(API + "/auth/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: regUser.value,
      password: regPass.value
    })
  });
  alert("Registered!");
}

// LOGIN
async function login() {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: logUser.value,
      password: logPass.value
    })
  });

  const data = await res.json();
  localStorage.setItem("token", data.token);
  window.location = "dashboard.html";
}

// LOAD TASKS
async function loadTasks() {
  const res = await fetch(API + "/tasks", {
    headers: { authorization: localStorage.getItem("token") }
  });
  const tasks = await res.json();

  tasksDiv.innerHTML = "";
  tasks.forEach(t => {
    tasksDiv.innerHTML += `
      <div class="task">
        ${t.title}
        <button onclick="deleteTask('${t._id}')">Delete</button>
      </div>
    `;
  });
}

// ADD TASK
async function addTask() {
  await fetch(API + "/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: localStorage.getItem("token")
    },
    body: JSON.stringify({ title: taskInput.value })
  });
  loadTasks();
}

// DELETE TASK
async function deleteTask(id) {
  await fetch(API + "/tasks/" + id, {
    method: "DELETE",
    headers: { authorization: localStorage.getItem("token") }
  });
  loadTasks();
}

// AUTO LOAD
if (window.location.pathname.includes("dashboard.html")) {
  const tasksDiv = document.getElementById("tasks");
  loadTasks();
}