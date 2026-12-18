// This file handles adding, completing, deleting, and saving tasks.
// The browser runs it after index.html has loaded.

// localStorage is a small store built into the browser.
// Data saved here stays after you refresh or close the tab.
const STORAGE_KEY = "todo-app-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

// Each task is a plain object: { id, text, done }.
let tasks = loadTasks();
render();

// "submit" fires when the user clicks Add or presses Enter.
form.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page, which a form does by default.
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  tasks.push({
    id: Date.now().toString(),
    text: text,
    done: false
  });

  input.value = "";
  saveTasks();
  render();
});

// Read the saved list. If nothing is saved yet, start with an empty array.
function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    // If the saved text is broken, start fresh instead of crashing.
    return [];
  }
}

// Turn the task array into text and store it under our key.
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Rebuild the visible list from the tasks array.
function render() {
  list.innerHTML = "";
  emptyMessage.hidden = tasks.length > 0;

  tasks.forEach(function (task) {
    const item = document.createElement("li");
    item.className = task.done ? "task done" : "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark " + task.text + " complete");
    checkbox.addEventListener("change", function () {
      task.done = checkbox.checked;
      saveTasks();
      render();
    });

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (current) {
        return current.id !== task.id;
      });
      saveTasks();
      render();
    });

    item.append(checkbox, label, deleteButton);
    list.appendChild(item);
  });
}
