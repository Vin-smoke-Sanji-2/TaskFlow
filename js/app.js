//==================================
// 1. SELECT HTML ELEMENTS
//================================== 

//Select Task Form
const taskForm = document.querySelector("#taskForm");

//Select Task Name Input
const taskNameInput = document.querySelector("#taskName");

//Select Due Date Input
const taskDueDateInput = document.querySelector("#taskDueDate");

//Select priority Input 
const taskPriorityInput = document.querySelector("#taskPriority");

//Select Status Input
const taskStatusInput = document.querySelector("#taskStatus");

//Select table body data
const taskTableBody = document.querySelector("#taskTableBody");
console.log(taskTableBody);

//Select Statistics Tasks Count
const totalTasksCount = document.querySelector("#totalTasksCount");

const completedTasksCount = document.querySelector("#completedTasksCount");

//Select Search Input
const searchInput = document.querySelector("#searchInput");

//=================================
// 2. FORM SUBMIT EVENT
//=================================

const tasks = [];

taskForm.addEventListener("submit",()=>{

    event.preventDefault();

    const taskName  =  taskNameInput.value;
    const dueDate = taskDueDateInput.value;
    const priority = taskPriorityInput.value;
    const status = taskStatusInput.value;

    // Create Task Object
const newTask = {
    id : Date.now(),
    taskName,
    dueDate,
    priority,
    status
}

tasks.push(newTask)
displayTasks();
updateTasksStats();
taskForm.reset();
});

//================================
//  3. Display Tasks Function
//================================

const displayTasks = ()=>{
    taskTableBody.innerHTML = "";

    tasks.forEach((task)=>{
        
        const priorityBadge = task.priority === "High" ? "bg-danger" :
                              task.priority === "Medium" ? "bg-warning text-dark" :
                              "bg-success";
        
        const statusBadge = task.status === "Pending" ? "bg-secondary" :
                            task.status === "In Progress" ? "bg-warning text-dark" :
                            "bg-success";

        const row = `
            <tr>
                <td>${task.taskName}</td>
                <td>${new Date(task.dueDate).toLocaleDateString("en-US",{
                    month : "short",
                    day : "numeric",
                    year : "numeric"
                })}</td>

                <td>
                    <span class="badge ${priorityBadge}">
                        ${task.priority}
                    </span>
                </td>
                <td>
                    <span class="badge ${statusBadge}">
                        ${task.status}
                    </span>
                </td>

                <td>
                    <button class="btn btn-sm btn-outline-primary">
                        Edit
                    </button>

                    <button class="btn btn-sm btn-outline-danger">
                        Delete
                    </button>
                </td>
            
            </tr>
        `;
        taskTableBody.innerHTML += row;
    });
}

//================================== 
// 4.Update Tasks Statistics
//==================================

const updateTasksStats = ()=>{
    totalTasksCount.textContent = tasks.length;

    const completedTasks = tasks.filter((task)=>{
        return task.status === "Completed";
    });

    completedTasksCount.textContent = completedTasks.length;
}

//==================================
// 5. Create Tasks row
//==================================
const createTaskRow = (task)=> {
    const priorityBadge = task.priority === "High" ? "bg-danger" :
                          task.priority === "Medium" ? "bg-warning text-dark" :
                          "bg-success";

    const statusBadge = task.status === "Pending" ? "bg-secondary" :
                        task.status === "In Progress" ? "bg-warning text-dark" :
                        "bg-success";

    return `
        <tr>
            <td>${task.taskName}</td>
            <td>${new Date(task.dueDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
            })}</td>

            <td>
                <span class="badge ${priorityBadge}">
                    ${task.priority}
                </span>
            </td>

            <td>
                <span class="badge ${statusBadge}">
                    ${task.status}
                </span>
            </td>

            <td>
                <button class="btn btn-sm btn-outline-primary">
                    Edit
                </button>

                <button class="btn btn-sm btn-outline-danger">
                    Delete
                </button>
            </td>
        </tr>
    `;
}

//=================================
// 6. Search Tasks
//================================
const searchTasks = ()=>{
    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter((task)=>{
        return task.taskName.toLowerCase().includes(searchText);
    });

    taskTableBody.innerHTML = "";

    filteredTasks.forEach((task)=>{
        taskTableBody.innerHTML += createTaskRow(task);
    });
}

searchInput.addEventListener("input",()=>{
    searchTasks();
    
});
