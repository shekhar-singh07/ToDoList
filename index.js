const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clrcompleted=document.getElementById("clearCompletedBtn");

addTaskBtn.addEventListener("click", function () {
    const taskName = prompt("Enter a task:");

    if (!taskName || taskName.trim() === "") return;

    createTask(taskName.trim());
});

function createTask(taskName){
    const li = document.createElement("li");
    li.className = "dashboard";

    li.innerHTML = `
        <span class="task-text">${taskName}</span>
        <div class="taskactions">
            <button class="button1 complete-btn">complete</button>
            <button class="button2 delete-btn">delete</button>
        </div>
    `;

   li.querySelector(".button1").onclick = (event) => {
    // 1. Toggle the class for the visual strike-through
    li.classList.toggle("completed-task");

    // 2. Change the button text based on whether the class exists
    if (li.classList.contains("completed-task")) {
        event.target.innerText = "completed"; // Change to 'completed'
    } else {
        event.target.innerText = "complete";  // Revert back if un-toggled
    }
};
    li.querySelector(".button2").onclick = () => {
        li.remove();
    };

    taskList.appendChild(li);
}

clrcompleted.addEventListener("click",function(){
    const completedTasks=document.querySelectorAll('.completed-task');

    completedTasks.forEach(task=>{
        task.remove();
    });
});
