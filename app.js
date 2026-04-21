let task = []; //empty array to store tasks

document.getElementById('addTaskBtn').addEventListener('click', function () {
    //get the vale of the input field
    let taskInput = document.getElementById('taskInput').value;
    //check if input field is empty
    if (taskInput){
    //add task to the array
    task.push(taskInput);
    //clear input field value
    document.getElementById('taskInput').value = '';
    // update task list display
    displayTasks();
    }
});

function displayTasks() {
// select taskList int the HTML
let taskList = document.getElementById('taskList');
// clear the existing html list
taskList.innerHTML = '';
// loop through each task in the array and create a list item for each
task.forEach((task, index) => {
    // create <li> element for each task
    let li = document.createElement ('li');
    //add styling
    li.classList.add(
        'list-group-item',
        'd-flex',
        'justify-content-between',
        'align-items-center'
    );

//set innerHTML of of the list with a task and remove button
li.innerHTML = `${task} <button class="btn btn-success btn-sm" onclick="removeTask(${index})">✔</button>`;
//append the list item to te task list in the HTML
taskList.appendChild(li);

})

}

function removeTask(index) {
    task.splice(index,1);
    displayTasks();
}

document.getElementById('clearTasksBtn').addEventListener('click',function() {
    task = [];
    displayTasks();
})