
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");
        li.textContent = task.text;

        li.style.padding = "12px";
        li.style.marginTop = "10px";
        li.style.backgroundColor = "#f1f1f1";
        li.style.borderRadius = "8px";
        li.style.cursor = "pointer";

        if (task.completed) {
            li.style.textDecoration = "line-through";
        }

        li.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            showTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Sil";
        deleteButton.style.marginLeft = "10px";

        deleteButton.addEventListener("click", function(event) {
            event.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

addButton.addEventListener("click", function() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Lütfen bir görev yaz!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    showTasks();

    taskInput.value = "";
});

showTasks();
