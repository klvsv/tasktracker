const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS Grid",
  "Build my own portfolio site",
  "Keep committing to GitHub",
  "Learn React",
];

const newTask: string = "Learn Git";
console.log(tasks);

if (!tasks.includes(newTask) && newTask !== "") {
  tasks.push(newTask);
  console.log(`Task added: ${newTask}`);
} else if (newTask === "") {
  console.log("Task title cannot be empty!");
} else {
  console.log(`'${newTask}' already exists in the list.`);
}

// remove a task from list
// indexOf returns -1 if task is not found
// otherwise it returns index of the task

const taskToRemove: string = "Learn Python";
const taskIndex: number = tasks.indexOf(taskToRemove);

if (taskIndex !== -1) {
  tasks.splice(taskIndex, 1);
  console.log(`Task removed: ${taskToRemove}`);
} else {
  console.log(`Task '${taskToRemove}' doesn't exist in the list.`);
}

console.log(tasks);

// search for task
const searchTask: string = "Learn Python";

if (tasks.includes(searchTask)) {
  console.log(`Task '${searchTask}' found in the list.`);
} else {
  console.log(`Task '${searchTask}' not found in the list.`);
}

// show all tasks OR show an empty list message if no tasks in array
if (tasks.length === 0) {
  console.log("No tasks available.");
} else {
  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
}

//show total number of tasks in tasks array
console.log(`
  ---------------
  Total tasks: ${tasks.length}
  ---------------`);

// create and modify backup of tasks array
const backupTasks: string[] = [...tasks];

backupTasks.push("Learn Next.js");
console.log("Original", tasks);
console.log("Backup:", backupTasks);

console.log(`Original tasks: ${tasks.length}`);
console.log(`Backup tasks: ${backupTasks.length}`);

console.log("\nTasks in reverse order:");
for (let i = tasks.length - 1; i >= 0; i--) {
  console.log(`${i + 1}. ${tasks[i]}`);
}

console.log("\nTasks with non-empty titles:");
const testTasks: string[] = [
  "Learn TypeScript",
  "",
  "Learn React",
  "",
  "Learn Astro",
];

for (const task of testTasks) {
  if (task === "") {
    continue;
  }
  console.log(task);
}

const firstThreeTasks: string[] = tasks.slice(0, 3);
console.log("\nFirst three tasks:");

for (const task of firstThreeTasks) {
  console.log(task);
}

//display first and last task
if (tasks.length > 0) {
  console.log(`\nFirst task: ${tasks[0]}`);
  console.log(`Last task: ${tasks[tasks.length - 1]}`);
} else {
  console.log("\nNo tasks available in list.");
}
