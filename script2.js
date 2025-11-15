const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="remove-btn">Delete</button>
    `;

    // Mark as Complete (toggle)
    li.addEventListener("click", (e) => {
        if (e.target.tagName !== "BUTTON") {
            li.classList.toggle("completed");
        }
    });

    // Delete Task
    li.querySelector(".remove-btn").addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
});
