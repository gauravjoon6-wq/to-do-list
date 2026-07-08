const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("listcontainer");

function addTask() {
  const taskText = inputBox.value.trim();

  if (taskText === '') {
    // agar search bar empty hoga to add button pe click karne pe alert aayega
    alert("Likh to le kuch, add button daba raha hai!");
  } else {
    createTaskElement(taskText);
    saveData();
  }
  inputBox.value = "";
}

// Enter dabane par bhi task add ho jaye
inputBox.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function createTaskElement(text, isChecked) {
  let li = document.createElement("li");
  if (isChecked) {
    li.classList.add("checked");
  }

  // task ka text ab ek alag span me rakha hai taaki edit karna aasan ho
  let taskSpan = document.createElement("span");
  taskSpan.classList.add("task-text");
  taskSpan.innerText = text; // innerHTML ki jagah innerText, taaki koi bhi text safe rahe
  li.appendChild(taskSpan);

  // edit icon (pencil)
  let editSpan = document.createElement("span");
  editSpan.classList.add("edit-btn");
  editSpan.innerHTML = "\u270E";
  li.appendChild(editSpan);

  // delete/cross icon
  let deleteSpan = document.createElement("span");
  deleteSpan.classList.add("delete-btn");
  deleteSpan.innerHTML = "\u00d7";
  li.appendChild(deleteSpan);

  listContainer.appendChild(li);
}

listContainer.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;

  // delete button pe click -> task hata do
  if (e.target.classList.contains("delete-btn")) {
    li.remove();
    saveData();
    return;
  }

  // edit button pe click -> edit mode chalu karo
  if (e.target.classList.contains("edit-btn")) {
    editTask(li);
    return;
  }

  // agar abhi text edit ho raha hai to check/uncheck mat karo
  const taskSpan = li.querySelector(".task-text");
  if (taskSpan.isContentEditable) return;

  // li ke baaki hisse pe click -> checked/unchecked toggle
  li.classList.toggle("checked");
  saveData();
}, false);

function editTask(li) {
  const taskSpan = li.querySelector(".task-text");
  const previousText = taskSpan.innerText;

  taskSpan.contentEditable = "true";
  taskSpan.focus();
  placeCursorAtEnd(taskSpan);

  function finishEditing() {
    taskSpan.contentEditable = "false";

    // agar khali chod diya to purana text wapas laga do
    if (taskSpan.innerText.trim() === "") {
      taskSpan.innerText = previousText;
    } else {
      taskSpan.innerText = taskSpan.innerText.trim();
    }

    saveData();
    taskSpan.removeEventListener("blur", finishEditing);
    taskSpan.removeEventListener("keydown", handleEditKeys);
  }

  function handleEditKeys(ev) {
    if (ev.key === "Enter") {
      ev.preventDefault();
      taskSpan.blur(); // Enter dabane par edit save ho jaye
    } else if (ev.key === "Escape") {
      taskSpan.innerText = previousText;
      taskSpan.blur();
    }
  }

  taskSpan.addEventListener("blur", finishEditing);
  taskSpan.addEventListener("keydown", handleEditKeys);
}

function placeCursorAtEnd(el) {
  const range = document.createRange();
  const sel = window.getSelection();
  range.selectNodeContents(el);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
}

showTask();
