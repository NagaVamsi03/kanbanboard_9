let taskId = 0;

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") return;

    const task = document.createElement("div");
    task.className = "task";
    task.id = "task-" + taskId++;
    task.draggable = true;
    task.innerText = text;

    task.ondragstart = drag;

    document.querySelector("#todo .task-list").appendChild(task);

    input.value = "";
}

function allowDrop(event) {
    event.preventDefault();
}

function drag(event) {
    event.dataTransfer.setData("text", event.target.id);
}

function drop(event) {
    event.preventDefault();
    const taskId = event.dataTransfer.getData("text");
    const task = document.getElementById(taskId);

    if (event.target.classList.contains("task-list")) {
        event.target.appendChild(task);
    } else if (event.target.classList.contains("column")) {
        event.target.querySelector(".task-list").appendChild(task);
    }
}
