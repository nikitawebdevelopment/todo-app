function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `${taskText} <span onclick="deleteTask(this)">X</span>`;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function deleteTask(task) {
    task.parentElement.remove();
}