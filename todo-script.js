const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-todo");
const todoList = document.getElementById("todo-list");
const emptyText = document.getElementById("empty-text");

const pagination = document.getElementById("pagination");
const prevPageBtn = document.getElementById("prev-page");
const nextPageBtn = document.getElementById("next-page");
const pageInfo = document.getElementById("page-info");

let currentPage = 1;
const itemsPerPage = 5;

addTodoBtn.disabled = true;

todoInput.addEventListener("input", () => {
  addTodoBtn.disabled = todoInput.value.trim() === "";
});

const rendertodos = () => {
  const todos = document.querySelectorAll(".todo-card");
  const totalItems = todos.length;

  if (totalItems === 0) {
    pagination.style.display = "none";
    pageInfo.textContent = "";
    return;
  }

  pagination.style.display = "flex";

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  todos.forEach((todo, index) => {
    todo.style.display = index >= start && index < end ? "" : "none";
  });

  pageInfo.textContent = `Page ${currentPage}`;
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = end >= totalItems;
};

addTodoBtn.addEventListener("click", () => {
  const todoText = todoInput.value.trim();
  if (!todoText) return;

  const listItem = document.createElement("li");
  listItem.classList.add("todo-card");

  const taskText = document.createElement("span");
  taskText.textContent = todoText;

  const editBtn = document.createElement("img");
  editBtn.src = "img/edit.png";
  editBtn.alt = "Edit";
  editBtn.classList.add("edit-icon");

  const deleteBtn = document.createElement("img");
  deleteBtn.src = "img/bin.png";
  deleteBtn.alt = "Delete";
  deleteBtn.classList.add("delete-icon");

  let isEditing = false;

  const updateSaveState = () => {
    const isEmpty = taskText.textContent.trim() === "";
    editBtn.style.opacity = isEmpty ? "0.5" : "1";
    editBtn.style.cursor = isEmpty ? "not-allowed" : "pointer";
  };

  taskText.addEventListener("input", () => {
    if (isEditing) updateSaveState();
  });

  editBtn.addEventListener("click", () => {
    if (!isEditing) {
      taskText.contentEditable = "true";
      taskText.focus();
      editBtn.src = "img/save.png";
      isEditing = true;
      updateSaveState();
    } else {
      if (taskText.textContent.trim() === "") return;

      taskText.contentEditable = "false";
      editBtn.src = "img/edit.png";
      editBtn.style.opacity = "1";
      editBtn.style.cursor = "pointer";
      isEditing = false;
    }
  });

  deleteBtn.addEventListener("click", () => {
    todoList.removeChild(listItem);

    const totalItems = document.querySelectorAll(".todo-card").length;

    if (totalItems === 0) {
      emptyText.style.display = "block";
      currentPage = 1;
    } else {
      if ((currentPage - 1) * itemsPerPage >= totalItems) {
        currentPage--;
      }
    }

    rendertodos();
  });

  listItem.append(taskText, editBtn, deleteBtn);
  todoList.appendChild(listItem);

  emptyText.style.display = "none";
  todoInput.value = "";
  addTodoBtn.disabled = true;

  rendertodos();
});

prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    rendertodos();
  }
});

nextPageBtn.addEventListener("click", () => {
  const totalItems = document.querySelectorAll(".todo-card").length;
  if (currentPage * itemsPerPage < totalItems) {
    currentPage++;
    rendertodos();
  }
});

rendertodos();
