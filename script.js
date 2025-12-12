let tasks = [];

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");

const todayTasks = document.getElementById("todayTasks");
const futureTasks = document.getElementById("futureTasks");
const completedTasks = document.getElementById("completedTasks");

// Add Task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const date = taskDate.value;

  if (!text || !date) {
    alert("Please enter a task and choose a date.");
    return;
  }

  const task = {
    id: Date.now(),
    text,
    date,
    completed: false
  };

  tasks.push(task);
  renderTasks();

  taskInput.value = "";
  taskDate.value = "";
});

// Render Sections
function renderTasks() {
  todayTasks.innerHTML = "";
  futureTasks.innerHTML = "";
  completedTasks.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML =
      `<span class="${task.completed ? "completed" : ""}">
        ${task.text} (${task.date})
      </span>`;

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.innerText = task.completed ? "Undo" : "Complete";
    completeBtn.classList.add("complete-btn");
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      renderTasks();
    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    };

    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Section Logic
    if (task.completed) {
      completedTasks.appendChild(li);
    } else if (task.date === today) {
      todayTasks.appendChild(li);
    } else {
      futureTasks.appendChild(li);
    }
  });
}
