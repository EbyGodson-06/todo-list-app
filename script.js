const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

renderTasks();

/* CREATE */

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === "") return;

    const task = {

        id: Date.now(),

        text,

        completed:false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

/* FILTER BUTTONS */

document
.querySelector(".filters")
.addEventListener("click", (e)=>{

    if(e.target.tagName==="BUTTON"){

        currentFilter =
        e.target.dataset.filter;

        renderTasks();
    }

});

/* EVENT DELEGATION */

taskList.addEventListener("click",(e)=>{

    const id =
    Number(
        e.target.closest("li")
        ?.dataset.id
    );

    if(!id) return;

    /* DELETE */

    if(e.target.classList.contains("delete")){

        tasks =
        tasks.filter(task =>
        task.id !== id);

    }

    /* COMPLETE */

    if(e.target.classList.contains("toggle")){

        const task =
        tasks.find(t=>t.id===id);

        task.completed =
        !task.completed;
    }

    /* UPDATE */

    if(e.target.classList.contains("edit")){

        const task =
        tasks.find(t=>t.id===id);

        const newText =
        prompt(
        "Edit Task",
        task.text
        );

        if(newText){

            task.text = newText;
        }
    }

    saveTasks();

    renderTasks();

});

/* SAVE */

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

/* READ + DISPLAY */

function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks =
    tasks.filter(task=>{

        if(currentFilter==="active")
        return !task.completed;

        if(currentFilter==="completed")
        return task.completed;

        return true;
    });

    filteredTasks.forEach(task=>{

        const li =
        document.createElement("li");

        li.dataset.id = task.id;

        if(task.completed){

            li.classList.add("completed");
        }

        li.innerHTML = `
        <span>${task.text}</span>

        <div>

        <button class="toggle">
        ✓
        </button>

        <button class="edit">
        Edit
        </button>

        <button class="delete">
        Delete
        </button>

        </div>
        `;

        taskList.appendChild(li);

    });

}