document.addEventListener("DOMContentLoaded", function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const tasksContainer = document.getElementById("tasksContainer");

  showTasks();

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
  });

  function addTask() {
    let text = taskInput.value.trim();
    if (text === "") return;

    tasks.push(text);
    saveTasks();
    showTasks();
    taskInput.value = "";
  }

  function showTasks() {
    if (tasks.length === 0) {
      tasksContainer.innerHTML = "<p class='text-muted'>No tasks yet</p>";
      return;
    }

    let html = "";
    tasks.forEach((task, index) => {
      html += `
        <div class="card p-2 mb-2 d-flex flex-row justify-content-between align-items-center">
          <span>${task}</span>
          <div>
            <button class="btn btn-sm btn-primary me-2" onclick="editTask(${index})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteTask(${index})">Delete</button>
          </div>
        </div>
      `;
    });

    tasksContainer.innerHTML = html;
  }

  window.editTask = function (index) {
    let newText = prompt("Edit your task:", tasks[index]);
    if (newText !== null && newText.trim() !== "") {
      tasks[index] = newText.trim();
      saveTasks();
      showTasks();
    }
  };

  window.deleteTask = function (index) {
    tasks.splice(index, 1);
    saveTasks();
    showTasks();
  };

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
