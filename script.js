const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    // get the task text and trim whitespace
    const taskText = taskInput.value.trim(); 
    if (taskText === "") return;

    const taskItem = document.createElement("li"); // create a new list item
    taskItem.textContent = taskText; // set the text content
    taskItem.classList.add("task") // add a class for styling

    // add a click event to remove task
    taskItem.addEventListener("click", function() {
        taskList.removeChild(taskItem); // remove the clicked task
    })

    taskList.appendChild(taskItem); // add the new task to the list
    taskInput.value = ""; // clear the input field
}