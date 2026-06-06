const tasks = [];

function createTask(task) {
    tasks.push(task);
}

function readTasks() {
    console.log(tasks);
}

function updateTask(index, newTask) {
    tasks[index] = newTask;
}

function deleteTask(index) {
    tasks.splice(index, 1);
}

createTask("Learn Node.js");
createTask("Learn MongoDB");

readTasks();

updateTask(0, "Learn Express.js");

readTasks();

deleteTask(1);

readTasks();