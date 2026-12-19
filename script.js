const STORAGE_KEY = "daily-ledger.tasks.v1";
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const message = document.querySelector("#form-message");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const clearButton = document.querySelector("#clear-completed");
let tasks = loadTasks();
let activeFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(task =>
      task && typeof task.id === "string" && typeof task.text === "string" &&
      typeof task.completed === "boolean"
    ) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    message.textContent = "Browser storage is unavailable. Your changes may not persist.";
    return false;
  }
}

function addTask(text) {
  tasks.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random(), text, completed: false, createdAt: new Date().toISOString() });
  saveTasks();
  render();
}

function updateTask(id, changes) {
  tasks = tasks.map(task => task.id === id ? { ...task, ...changes } : task);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  render();
}

function formatAdded(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" }).format(date);
}

function render() {
  const completed = tasks.filter(task => task.completed).length;
  const active = tasks.length - completed;
  document.querySelector("#count-all").textContent = tasks.length;
  document.querySelector("#count-active").textContent = active;
  document.querySelector("#count-completed").textContent = completed;
  document.querySelector("#progress-copy").textContent = completed + " of " + tasks.length + " finished";
  clearButton.disabled = completed === 0;

  filterButtons.forEach(button => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  const visible = tasks.filter(task =>
    activeFilter === "all" ||
    (activeFilter === "active" && !task.completed) ||
    (activeFilter === "completed" && task.completed)
  );
  list.replaceChildren();

  if (!visible.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    const mark = document.createElement("span");
    mark.className = "empty-mark";
    mark.textContent = "↳";
    const copy = document.createElement("p");
    copy.append(document.createTextNode(activeFilter === "completed" ? "Nothing finished just yet." : activeFilter === "active" ? "No open tasks. You're clear." : "Your list is clear."));
    const small = document.createElement("small");
    small.textContent = activeFilter === "all" ? "Add a task when you're ready." : "Try another filter or add something new.";
    copy.append(document.createElement("br"), small);
    empty.append(mark, copy);
    list.append(empty);
    return;
  }

  visible.forEach(task => {
    const item = document.createElement("li");
    item.className = "task-item" + (task.completed ? " is-complete" : "");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", (task.completed ? "Mark as to do: " : "Mark complete: ") + task.text);
    checkbox.addEventListener("change", () => updateTask(task.id, { completed: checkbox.checked }));

    const textWrap = document.createElement("div");
    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    const date = document.createElement("span");
    date.className = "task-date";
    date.textContent = formatAdded(task.createdAt);
    textWrap.append(text, date);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-task";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete task: " + task.text);
    remove.addEventListener("click", () => deleteTask(task.id));
    item.append(checkbox, textWrap, remove);
    list.append(item);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    message.textContent = "Write a task before adding it.";
    input.focus();
    return;
  }
  addTask(text);
  input.value = "";
  message.textContent = "Added to your list.";
  input.focus();
});

filterButtons.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  render();
}));

clearButton.addEventListener("click", () => {
  const count = tasks.filter(task => task.completed).length;
  if (!count) return;
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  render();
  message.textContent = count + (count === 1 ? " completed task cleared." : " completed tasks cleared.");
});

document.querySelector("#today-date").textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
document.querySelector("#year").textContent = new Date().getFullYear();
render();