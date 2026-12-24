
let listName = document.getElementById("listName");
let createBtn = document.getElementById("createBtn");
let heading = document.getElementById("heading");

let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let resetBtn = document.getElementById("resetBtn");

let tasks = [];
let listCreated = false;


// Create New List

createBtn.addEventListener("click", function() {

    if (listName.value.trim() === "") {
        alert("Please enter your list name.");
    }
    else {
        heading.textContent = listName.value;

        listCreated = true;

        listName.value = "";

        alert("New list created successfully!");
    }

});


// Display Tasks

function showTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        let emptyMessage = document.createElement("li");

        emptyMessage.textContent = "Your task list is empty!";
        emptyMessage.className = "empty";

        taskList.appendChild(emptyMessage);
    }
    else {

        for (let i = 0; i < tasks.length; i++) {

            let li = document.createElement("li");

            let taskText = document.createElement("span");

            taskText.textContent = tasks[i];
            taskText.className = "task-text";

            let actions = document.createElement("div");

            actions.className = "actions";

            let editBtn = document.createElement("button");

            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";

            editBtn.addEventListener("click", function() {

                let newTask = prompt("Enter updated task:", tasks[i]);

                if (newTask !== null && newTask.trim() !== "") {

                    tasks[i] = newTask.trim();

                    showTasks();
                }

            });

            let deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";

            deleteBtn.addEventListener("click", function() {

                tasks.splice(i, 1);

                showTasks();
            });

            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            li.appendChild(taskText);
            li.appendChild(actions);

            taskList.appendChild(li);
        }
    }
}


// Add New Task

addBtn.addEventListener("click", function() {

    if (listCreated === false) {
        alert("Please create a list first.");
    }
    else if (taskInput.value.trim() === "") {
        alert("Please enter a task.");
    }
    else {

        tasks.push(taskInput.value.trim());

        taskInput.value = "";

        showTasks();
    }

});


// Reset Entire List

resetBtn.addEventListener("click", function() {

    tasks = [];

    listCreated = false;

    heading.textContent = "My Daily Tasks";

    listName.value = "";

    taskInput.value = "";

    showTasks();

    alert("Your entire list has been reset.");

});
