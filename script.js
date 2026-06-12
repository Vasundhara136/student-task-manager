let count = 0;

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleTask(this)">
            ${taskText}
        </span>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    count++;
    document.getElementById("count").innerText = count;

    taskInput.value = "";
}

function toggleTask(element){
    element.classList.toggle("completed");
}

function deleteTask(button){
    button.parentElement.remove();

    count--;
    document.getElementById("count").innerText = count;
}