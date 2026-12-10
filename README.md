# To-Do List (JavaScript)

A console-based To-Do List application written in JavaScript using Node.js. This project was created as a homework assignment for the **SoftServe Full Stack Course**.

## Table of Contents

- [Run it](#run-it)
- [Application purpose](#application-purpose)
- [Implemented features](#implemented-features)
- [Validation and error handling](#validation-and-error-handling)
- [JSON import and export](#json-import-and-export)
- [Testing and screenshots](#testing-and-screenshots)
- [Challenges encountered](#challenges-encountered)
- [Lessons learned](#lessons-learned)
- [Conclusion](#conclusion)

## Run it

Make sure [Node.js](https://nodejs.org/) is installed, then run:

```bash
node functions.js
```

## Application purpose

The application allows users to manage tasks stored as objects in an array. Each task contains an ID, a title, and a completion status.

```js
{
  id: 1,
  title: "Learn JavaScript",
  completed: false
}
```

The project focuses on JavaScript fundamentals, including functions, arrays, objects, validation, error handling, and JSON.

## Implemented features

| Function | Description |
| --- | --- |
| `addTask(title)` | Adds a task with a unique ID. |
| `showTasks()` | Displays all tasks and their statuses. |
| `markCompleted(id)` | Marks a task as completed. |
| `changeCompletedStatus(id)` | Toggles task status. |
| `removeTask(id)` | Removes a task by ID. |
| `findTask(keyword)` | Searches tasks by title. |
| `countTasks()` | Counts all tasks. |
| `countCompletedTasks()` | Counts completed tasks. |
| `exportTasks()` | Exports tasks as a JSON string. |
| `importTasks(jsonString)` | Validates and imports tasks from JSON. |
| `errorCatching(myFunction, argument)` | Handles errors using `try...catch`. |

## Validation and error handling

The application validates task titles, IDs, and imported JSON data. It also handles cases when a task does not exist or the input is invalid.

Errors are handled using `throw`, `try...catch`, and a reusable `errorCatching()` function.

## JSON import and export

- `JSON.stringify()` converts the tasks array into a JSON string.
- `JSON.parse()` converts JSON data back into JavaScript objects.

Imported data is validated before being added to the tasks array, and new IDs are assigned to imported tasks.

## Testing and screenshots

The following screenshots demonstrate the application running in the terminal.

### 1. Adding and managing tasks

Adding tasks, changing their statuses, and removing a task.

![Adding and managing tasks](Screenshots/add-and-manage-tasks.png)

### 2. Searching and counting tasks

Search results, the task list, and task counts.

![Searching and counting tasks](Screenshots/search-and-count-tasks.png)

### 3. JSON import and export

Importing tasks and exporting the task list as JSON.

![JSON import and export](Screenshots/json-import-export.png)

### 4. Error handling

Validation errors, invalid IDs, missing tasks, and invalid JSON.

![Error handling](Screenshots/error-handling.png)

## Challenges encountered

- Understanding the difference between `return` and `console.log()`.
- Choosing the correct array methods, especially `slice()` and `splice()`.
- Finding and filtering objects inside an array.
- Working with JSON parsing and validation.
- Implementing reusable error handling with `try...catch`.

## Lessons learned

- Working with arrays of objects and array methods.
- Validating function arguments and handling errors.
- Using `return`, `throw`, and `try...catch`.
- Importing and exporting data with JSON.
- Testing both successful operations and invalid inputs.

## Conclusion

This project helped me strengthen my understanding of JavaScript fundamentals and apply them in a practical console application.
