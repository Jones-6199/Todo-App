const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  // mark as done on click
  li.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.style.animation = "fadeOut 0.4s forwards";
    setTimeout(() => li.remove(), 400);
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = "";
}

// allow Enter key to add task
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});
