// -----------------------------
// ☆ Data ☆☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS Grid",
  "Build my own devblog",
  "Keep committing to GitHub",
  "Learn React",
];

// -----------------------------
// ☆ Functions ☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

// check if a task exists
function taskExists(title: string): boolean {
  return tasks.includes(title);
}

// add a task
function addTask(title: string): void {
  const cleanTitle = title.trim();

  if (cleanTitle === "") {
    console.log("Task title cannot be empty.");
    return;
  }

  if (taskExists(cleanTitle)) {
    console.log("Task already exists.");
    return;
  }

  tasks.push(cleanTitle);
  console.log(`Task added: ${cleanTitle}`);
}

// remove task
function removeTask(title: string): void {
  const index = tasks.indexOf(title);

  if (index === -1) {
    console.log("Task not found.");
    return;
  }

  tasks.splice(index, 1);
  console.log(`Task removed: ${title}`);
}

// get number of tasks
function getTaskCount(list: string[] = tasks): number {
  return list.length;
}

// search for tasks
function searchTasks(query: string): string[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.toLowerCase().includes(searchQuery));
}

// get a sorted copy
function getSortedTasks(): string[] {
  return tasks.toSorted();
}

// display task list
function displayTasks(list: string[] = tasks): void {
  console.log("\nTASK TRACKER");
  console.log("--------------------");

  if (list.length === 0) {
    console.log("No tasks available.");
  } else {
    list.forEach((task, index) => console.log(`${index + 1}. ${task}`));
  }

  console.log("--------------------");
  console.log(`Total tasks: ${getTaskCount(list)}`);
}

// create backup
function getBackup(): string[] {
  return [...tasks];
}

// remove all tasks
function clearTasks(): void {
  tasks.splice(0, tasks.length);
  console.log("All tasks removed.");
}

// -----------------------------
// ☆ App ☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

// add tasks
console.log("\n--- Add tasks ---");

addTask("Learn Astro");
addTask("Learn React");
addTask("");
addTask("    ");
addTask("    Learn Next.js");

// remove tasks
console.log("\n--- Remove tasks ---");

removeTask("Practice CSS Grid");
removeTask("Learn Python");

// check tasks exists
console.log("\n--- Check tasks ---");

console.log(`Learn React exists: ${taskExists("Learn React")}`);
console.log(`Learn Python exists: ${taskExists("Learn Python")}`);

// display all tasks
console.log("\n--- All tasks ---");

displayTasks();

// task count
console.log("\n--- Task count---");

console.log(getTaskCount());

// search tasks
console.log("\n--- Search: learn ---");

displayTasks(searchTasks("learn"));

// test case insensitive
console.log("\n--- Search: LEARN ---");

displayTasks(searchTasks("LEARN"));

// search with no match
console.log("\n--- Search: Python ---");

displayTasks(searchTasks("Python"));

// sorted tasks
console.log("\n--- Sorted tasks ---");

displayTasks(getSortedTasks());

// original tasks order
console.log("\n--- Original task ordr ---");

displayTasks();

// test backup
console.log("\n--- Backup ---");

const backupTasks = getBackup();
backupTasks.push("Learn Git");

console.log("Original:", tasks);
console.log("Backup:", backupTasks);

// clear all
console.log("\n--- Clear tasks ---");

clearTasks();
displayTasks();

// add tasks to the now empty list
console.log("\n--- Add new tasks ---");

addTask("Learn TypeScript");
addTask("Learn Git");

displayTasks();
