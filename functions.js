// Add Task function

let tasks = [];
let nextId = 1;

function addTask(title, completed = false) {
  if (!title.trim()) {
    throw new Error("Title cannot be empty");
  }
  const id = nextId++;
  const task = {
    id,
    title,
    completed,
  };
  tasks.push(task);
  return task;
}

// Display All Tasks

function showTasks() {
  let result = "";

  for (const task of tasks) {
    let status;

    if (task.completed === false) {
      status = "[ ]";
    } else {
      status = "[x]";
    }

    result += `${status} ${task.id} - ${task.title}\n`;
  }

  return result;
}

//Mark Task as Completed

function markCompleted(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new TypeError("ID must be a positive integer");
  }
  const task = tasks.find((task) => task.id === id);
  if (!task) {
    throw new Error(`Unable to Complete. Task with id(${id}) is not found`);
  }
  task.completed = true;
  return `Task with id(${id}) completed successfully`;
}

//Change Completed status(toggle)

function changeCompletedStatus(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new TypeError("ID must be a positive integer");
  }
  const task = tasks.find((task) => task.id === id);
  if (!task) {
    throw new Error(
      `Unable to Change task status. Task with id(${id}) is not found`,
    );
  }
  if (task.completed === false) {
    task.completed = true;
    return `Task status with id(${id}) changed successfully`;
  } else {
    task.completed = false;
    return `Task status with id(${id}) changed successfully`;
  }
}

// Remove Task

function removeTask(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new TypeError("ID must be a positive integer");
  }
  const task = tasks.find((task) => task.id === id);
  if (!task) {
    throw new Error(`Unable to Remove. Task with id(${id}) is not found`);
  }
  const taskIndex = tasks.indexOf(task);
  tasks.splice(taskIndex, 1);
  return `Task with id(${id}) removed successfully`;
}

// Search Tasks

function findTask(keyword) {
  const foundTasks = tasks.filter((task) => task.title.includes(keyword));

  return foundTasks;
}

// Count Tasks

function countTasks() {
  return tasks.length;
}

// Count Completed Tasks

function countCompletedTasks() {
  let taskCopleted = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed === true) {
      taskCopleted++;
    }
  }
  return taskCopleted;
}

//Export

const jsonTasks = `[
    {
        "id": 1,
        "title": "Json Task 1",
        "completed": false
    },
    {
        "id": 2,
        "title": "Json Task 2",
        "completed": true
    }
]`;

const bedJson = `[
    {
        "id": 1,
        "title": "Json Task 1",
        "completed": 1234
    },
    {
        "id": 2,
        "title": "Json Task 2",
        "completed": true
    }
]`;

function exportTasks() {
  return JSON.stringify(tasks, null, 2);
}

//Import

function importTasks(jsonString) {
  let jsonParsed = JSON.parse(jsonString);

  if (!Array.isArray(jsonParsed)) {
    throw new TypeError("Data must be an array");
  }

  if (!jsonParsed.every((task) => typeof task === "object" && task !== null)) {
    throw new TypeError("Invalid task object");
  }

  if (
    !jsonParsed.every(
      (task) =>
        typeof task.title === "string" && typeof task.completed === "boolean",
    )
  ) {
    throw new TypeError("Invalid task properties");
  }
  if (jsonParsed.some((task) => task.title.trim() === "")) {
    throw new Error("Title cannot be empty");
  }

  for (let i = 0; i < jsonParsed.length; i++) {
    jsonParsed[i].id = nextId++;
    tasks.push(jsonParsed[i]);
  }
  return tasks;
}

function errorCatching(myFunction, argument) {
  try {
    return myFunction(argument);
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
  }
}

// ==============================
// Testing - Successful operations
// ==============================

console.log("=== ADD TASKS ===");

console.log(addTask("Create To do List"));
console.log(addTask("Buy a guitar"));
console.log(addTask("Learn JS"));
console.log(addTask("Pay bills"));

console.log("\n=== MARK TASK AS COMPLETED ===");

console.log(markCompleted(1));

console.log("\n=== CHANGE TASK STATUS ===");

console.log(changeCompletedStatus(2));

console.log("\n=== SEARCH TASKS ===");

console.log(findTask("Learn"));

console.log("\n=== REMOVE TASK ===");

console.log(removeTask(3));

console.log("\n=== DISPLAY ALL TASKS ===");

console.log(showTasks());

console.log("\n=== COUNT TASKS ===");

console.log(countTasks());

console.log("\n=== COUNT COMPLETED TASKS ===");

console.log(countCompletedTasks());

console.log("\n=== EXPORT TASKS ===");

console.log(exportTasks());

console.log("\n=== IMPORT TASKS ===");

console.log(importTasks(jsonTasks));

// ==============================
// Testing - Error handling
// ==============================

console.log("\n=== ERROR HANDLING ===");

errorCatching(addTask, " ");
errorCatching(markCompleted, " ");
errorCatching(changeCompletedStatus, 55);
errorCatching(removeTask, -1);
errorCatching(importTasks, bedJson);
