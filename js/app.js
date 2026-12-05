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

//Select Statistics Tasks Count
const totalTasksCount = document.querySelector("#totalTasksCount");

const completedTasksCount = document.querySelector("#completedTasksCount");

//Select Search Input
const searchInput = document.querySelector("#searchInput");

//Select Edit Button
const submitTaskButton = document.querySelector("#submitTaskBtn");

// Select Bootstrap Modal Element
const modalElement = document.querySelector("#addTaskModal");

// Select Status Filter Drop Down
const statusFilter = document.querySelector("#statusFilter");

// Select Priority Filter
const priorityFilter = document.querySelector("#priorityFilter");

// Select Sorting Filter
const sortTasks = document.querySelector("#sortTasks");

//Select User's Account , Name and Avatar
const userName = document.querySelector("#userName");
const userAvatar = document.querySelector("#userAvatar");
const userAccountType = document.querySelector("#userAccountType");

// Select userProfile Dropdown
const userProfile = document.querySelector("#userProfile");
const profileDropdown = document.querySelector("#profileDropdown");

// Select sidebar navigation
const  myTasksLink = document.querySelector("#myTasksLink");
const dashboardLink = document.querySelector("#dashboardLink");
const settingsLink = document.querySelector("#settingsLink");

// Select Dashboard Sections
const dashboardContent = document.querySelector(".dashboard-content");
const taskSection = document.querySelector(".task-section");

// Select Profile's Dropdown 
const dropdownMyTasksLink = document.querySelector("#dropdownMyTasksLink");

// Select setting button
const settingsContent = document.querySelector(".settings-content"); 

//=================================
// 2. FORM SUBMIT EVENT
//=================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingTaskId = null;

taskForm.addEventListener("submit",(event)=>{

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

if (editingTaskId !== null) {
    tasks = tasks.map((task) => {
        if (task.id === editingTaskId) {
            return {
                ...task,
                taskName,
                dueDate,
                priority,
                status
            };
        }

        return task;
    });
} else {
    tasks.push(newTask);
}
saveTasks();

// Display all tasks
renderFilteredTasks();

updateTasksStats();
taskForm.reset();
editingTaskId = null;
submitTaskButton.textContent = "Add Task";
});

//================================
//  3. Display Tasks Function
//================================
const displayTasks = ()=>{
    taskTableBody.innerHTML = "";

    tasks.forEach((task)=>{
        taskTableBody.innerHTML += createTaskRow(task);
    });
}

//==================================
// 4. Delete Tasks Buttons
//==================================

taskTableBody.addEventListener("click", (event) => {

    // 1. Find the clicked Delete button
    const deleteButton = event.target.closest(".delete-task-btn");

    if (!deleteButton) return;

    // 2. Get the task ID
    const taskId = deleteButton.dataset.id;

    // 3. Remove the selected task
    tasks = tasks.filter((task) => {
        return task.id !== Number(taskId);
    });

    // 4. Save updated tasks to Local Storage
    saveTasks();

    // 5. Update the table and Statistic
    renderFilteredTasks();
    updateTasksStats();
});

//==================================
// 5. Edit Task Button
//===================================
taskTableBody.addEventListener("click", (event)=>{
    // 1. Find the clicked Edit button
    const editButton = event.target.closest(".edit-task-btn");

    if(!editButton) return;

    // 2. Get the task ID
    const taskId = editButton.dataset.id;
    editingTaskId = Number(taskId);

    // 3. Find the selected task
    const selectedTask = tasks.find((task)=>{
        return task.id === Number(taskId);
    });

    // 4. Fill the form
    taskNameInput.value = selectedTask.taskName;
    taskDueDateInput.value = selectedTask.dueDate;
    taskPriorityInput.value = selectedTask.priority;
    taskStatusInput.value = selectedTask.status;

    // 5. Change button text
    submitTaskButton.textContent = "Update Task";

    // 6. Open Modal
    const taskModal = bootstrap.Modal.getOrCreateInstance(modalElement);
    taskModal.show();
});

//=================================
// 6. Search Tasks + Status Filter
//================================
const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3
};

const renderFilteredTasks = ()=>{
    const searchText = searchInput.value.toLowerCase();
    const selectedstatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;

    const filteredTasks = tasks.filter((task)=>{
        const matchesSearch = task.taskName.toLowerCase().includes(searchText);

        const matchesStatus = selectedstatus === "All" || task.status === selectedstatus;

        const matchesPriority = selectedPriority === "All" || task.priority === selectedPriority;
        
        return matchesSearch && matchesStatus && matchesPriority;
    });

    const sortValue = sortTasks.value;

    filteredTasks.sort((a,b)=>{
        return sortValue === "earliest" ?
            new Date(a.dueDate) - new Date(b.dueDate) :
        sortValue === "latest" ? 
            new Date(b.dueDate) - new Date(a.dueDate) :
        sortValue === "high" ?
            priorityOrder[a.priority] - priorityOrder[b.priority] :
        sortValue === "low" ?
            priorityOrder[b.priority] - priorityOrder[a.priority] :
            0;
    });

    taskTableBody.innerHTML = "";

    filteredTasks.forEach((task)=>{
        taskTableBody.innerHTML += createTaskRow(task);
    });

}

// Search Event
searchInput.addEventListener("input", ()=>{
    renderFilteredTasks();
})

// Status Event
statusFilter.addEventListener("change", ()=>{
    renderFilteredTasks();
})

// Priority Filter Event
priorityFilter.addEventListener("change", () => {
    renderFilteredTasks();
});

// Sorting Event
sortTasks.addEventListener("change",()=>{
    renderFilteredTasks();
})

//================================== 
// 7.Update Tasks Statistics
//==================================
const updateTasksStats = ()=>{
    totalTasksCount.textContent = tasks.length;

    const completedTasks = tasks.filter((task)=>{
        return task.status === "Completed";
    });

    completedTasksCount.textContent = completedTasks.length;
}

//==================================
// 8. Create Tasks row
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
                <button class="btn btn-sm btn-outline-primary edit-task-btn"
                               data-id="${task.id}">
                    Edit
                </button>

                <button class="btn btn-sm btn-outline-danger delete-task-btn"
                               data-id="${task.id}">
                    Delete
                </button>
            </td>
        </tr>
    `;
}

//==================================================
// 9. Reset form inputs when the modal is closed
//==================================================
    modalElement.addEventListener("hidden.bs.modal", () => {
    taskForm.reset();
});

//=============================================
// 10. Store data in local storage
//=============================================
const saveTasks = ()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
displayTasks();
updateTasksStats();

//==================================
// 11. User Account
//==================================

const currentUser = {
    name: "Lu Min Aung",
    accountType: "Admin"
};

// Display User Information
userName.textContent = currentUser.name;
userAccountType.textContent = currentUser.accountType;
userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();

// Toggle Dropdown
userProfile.addEventListener("click", () => {
    // profileDropdown.style.display =
    //     profileDropdown.style.display === "block" ? "none" : "block";
    profileDropdown.classList.toggle("show");
});

// Close Dropdown When Clicking Outside
document.addEventListener("click", (event) => {

    if (
        !userProfile.contains(event.target) &&
        !profileDropdown.contains(event.target)
    ) {
        profileDropdown.classList.remove("show");
    }

});

//==============================
// 12. Sidebar Navigation
//==============================
const dashboardNavItem = dashboardLink.parentElement;
const myTasksNavItem = myTasksLink.parentElement;
const settingsNavItem = settingsLink.parentElement;

// Page Navigation function
const showPage = (page) => {

    // Show / Hide Sections
    dashboardContent.style.display =
        page === "dashboard" ? "block" : "none";

    taskSection.style.display =
        page === "settings" ? "none" : "block";

    settingsContent.style.display =
        page === "settings" ? "block" : "none";

    // Update Active Navigation
    dashboardNavItem.classList.toggle("active", page === "dashboard");

    myTasksNavItem.classList.toggle("active", page === "myTasks");

    settingsNavItem.classList.toggle("active", page === "settings");

    // Save Current Page
    localStorage.setItem("activePage", page);

};

// Dashboard Navigation
dashboardLink.addEventListener("click" ,(event)=>{
    event.preventDefault();

    showPage("dashboard");
})

// My Tasks Navigation
myTasksLink.addEventListener("click", (event)=>{
    event.preventDefault();

    showPage("myTasks");
})

// Saving page in local storage
const savedPage = localStorage.getItem("activePage");
showPage(savedPage || "dashboard");

// My Tasks From Profile Dropdown
dropdownMyTasksLink.addEventListener("click", (event) => {
    event.preventDefault();

    showPage("myTasks");

    // Close Profile Dropdown
    profileDropdown.classList.remove("show");
});

//==================================
// 13. Settings Navigation
//==================================
settingsLink.addEventListener("click", (event) => {

    event.preventDefault();

    showPage("settings");

});
// Initialize Lucide Icons
lucide.createIcons();
