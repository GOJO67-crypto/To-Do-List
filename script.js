const taskList = document.getElementById("taskList");

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <div>
            <button onclick="completeTask(this)">✓</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    taskList.appendChild(li);
    input.value = "";
}

function completeTask(button) {
    button.parentElement.parentElement.classList.toggle("completed");
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
}
