// Add Task function

const tasks = [];
let nextId = 1;
function addTask( title, completed = false){ 
const id = nextId++;
    const task = {
        id,
        title,
        completed
    };
    tasks.push(task);
}

addTask('Learn English');
console.log(tasks);

//Display All Tasks
function showTasks() {
    for (const task of tasks) {
        let status;

        if (task.completed === false) {
            status = "[ ]";
        } else {
            status = "[x]";
        }

        console.log(`${status} ${task.id} - ${task.title}`);
    }
}
showTasks();

//Mark Task as Completed
//Remove Task
//Search Tasks
//Count Tasks
//Count Completed Tasks

