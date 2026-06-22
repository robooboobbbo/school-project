const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskMessage = document.querySelector("#taskMessage");
const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");

let tasks = [];

function showMessage(element, message, type) {
  if (!element) return;
  element.textContent = message;
  element.className = `form-message ${type}`;
}

function updateTaskSummary() {
  if (!totalTasks || !completedTasks) return;
  totalTasks.textContent = tasks.length;
  completedTasks.textContent = tasks.filter((task) => task.completed).length;
}

function renderTasks() {
  if (!taskList) return;

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = task.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      tasks[index].completed = checkbox.checked;
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((_, taskIndex) => taskIndex !== index);
      showMessage(taskMessage, "Task deleted successfully.", "success");
      renderTasks();
    });

    item.append(checkbox, text, deleteButton);
    taskList.appendChild(item);
  });

  updateTaskSummary();
}

if (taskForm) {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = taskInput.value.trim();

    if (!title) {
      showMessage(taskMessage, "Please enter a task before adding it.", "error");
      return;
    }

    tasks.push({ title, completed: false });
    taskInput.value = "";
    showMessage(taskMessage, "Task added successfully.", "success");
    renderTasks();
  });

  tasks = [
    { title: "Read lecture notes for COS 106", completed: false },
    { title: "Submit practical web technology project", completed: false }
  ];
  renderTasks();
}

const contactForm = document.querySelector("#contactForm");
const contactMessage = document.querySelector("#contactMessage");
const contactFields = document.querySelector(".contact-fields");
const successAnimation = document.querySelector(".success-animation");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function containsOnlyDigits(phone) {
  return /^\d+$/.test(phone);
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !phone || !message) {
      showMessage(contactMessage, "All fields are required.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showMessage(contactMessage, "Please enter a valid email address.", "error");
      return;
    }

    if (!containsOnlyDigits(phone)) {
      showMessage(contactMessage, "Phone number must contain only digits.", "error");
      return;
    }

    contactForm.reset();
    if (contactFields && successAnimation) {
      contactForm.classList.add("success-mode");
      successAnimation.setAttribute("aria-hidden", "false");

      window.setTimeout(() => {
        contactForm.classList.remove("success-mode");
        successAnimation.setAttribute("aria-hidden", "true");
        showMessage(contactMessage, "", "");
      }, 3600);
      return;
    }

    showMessage(contactMessage, "Your message has been validated successfully.", "success");
    contactForm.reset();
  });
}
