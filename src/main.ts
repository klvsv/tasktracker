// -----------------------------
// ☆ Types ☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
};

// -----------------------------
// ☆ Data ☆☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

const tasks: Task[] = [];

// -----------------------------
// ☆ Functions ☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

function validateTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
): boolean {
  if (title.trim() === "") {
    console.log("The task title cannot be empty.");
    return false;
  }

  if (![1, 2, 3].includes(priority)) {
    console.log("Priority must be 1, 2 or 3.");
    return false;
  }

  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    console.log("The estimated time must be more than 0");
    return false;
  }

  return true;
}

function addTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (!validateTask(title, priority, estimatedMinutes)) {
    return undefined;
  }
  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description?.trim() || undefined,
    priority: priority,
    estimatedMinutes: estimatedMinutes,
    spentMinutes: 0,
    isCompleted: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  console.log(`Task added: ${task.title}`);

  return task;
}

function getTasks(): Task[] {
  return tasks;
}

function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

function updateTask(
  id: string,
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  if (!validateTask(title, priority, estimatedMinutes)) {
    return;
  }

  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}

function completeTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }
  task.isCompleted = true;
  console.log(`Task is completed: ${task.title}`);
}

function reopenTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }
  task.isCompleted = false;
  console.log(`Task reopened: ${task.title}`);
}

function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }
  if (!Number.isFinite(minutes) || minutes <= 0) {
    console.log("Minutes must be more than 0");
    return;
  }

  task.spentMinutes += minutes;
  console.log(`Added ${minutes} minutes to: ${task.title}`);
}

function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("Task not found");
    return;
  }

  const removedTask = tasks[index];

  tasks.splice(index, 1);
  console.log(`Task removed: ${removedTask.title}`);
}

function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.title.toLowerCase().includes(searchQuery));
}

function getCompletedTasks(): Task[] {
  return tasks.filter((task) => task.isCompleted);
}

function getPendingTasks(): Task[] {
  return tasks.filter((task) => !task.isCompleted);
}

function getSortedTasks(): Task[] {
  return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

function getPriorityLabel(priority: number): string {
  switch (priority) {
    case 1:
      return "Low";
    case 2:
      return "Medium";
    case 3:
      return "High";
    default:
      return "Unknown";
  }
}

function getStatusLabel(isCompleted: boolean): string {
  return isCompleted ? "Completed" : "Not completed";
}

function displayTasks(taskList: Task[] = tasks): void {
  console.log("\n=====================================");
  console.log("              TASK TRACKER             ");
  console.log("=======================================\n");

  if (taskList.length === 0) {
    console.log("No tasks available");
  } else {
    taskList.forEach((task, index) => {
      const {
        title,
        description,
        priority,
        isCompleted,
        estimatedMinutes,
        spentMinutes,
        createdAt,
      } = task;

      const displayDescription = description || "No description provided";

      const priorityLabel = getPriorityLabel(priority);
      const statusLabel = getStatusLabel(isCompleted);

      let remainingMinutes = estimatedMinutes - spentMinutes;
      let exceededMinutes = 0;

      if (remainingMinutes < 0) {
        exceededMinutes = -remainingMinutes;
        remainingMinutes = 0;
      }

      const formattedDate = new Date(createdAt).toLocaleDateString("sv-SE");

      console.log(`${index + 1}. ${title}`);
      console.log("----------------------------------");
      console.log(`Description: ${displayDescription}`);
      console.log(`Priority: ${priorityLabel}`);
      console.log(`Status: ${statusLabel}`);
      console.log(`Estimated time: ${estimatedMinutes} minutes`);
      console.log(`Spent time: ${spentMinutes} minutes`);
      console.log(`Remaining time: ${remainingMinutes} minutes`);

      if (exceededMinutes > 0) {
        console.log(`Exceeded time: ${exceededMinutes} minutes`);
      }

      console.log(`Created: ${formattedDate}`);
      console.log("");
    });
  }

  console.log("===================================");
  console.log(`Total tasks: ${getTaskCount(taskList)}`);
  console.log("===================================");
}

function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}

function displayStatistics(): void {
  const totalTasks = getTaskCount();
  const completedTasks = getCompletedTasks().length;
  const pendingTasks = getPendingTasks().length;

  const completionRate =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  console.log("\n================================");
  console.log("            STATISTICS            ");
  console.log("==================================");

  console.log(`Total tasks: ${totalTasks}`);
  console.log(`Completed: ${completedTasks}`);
  console.log(`Pending: ${pendingTasks}`);
  console.log(`Completion rate: ${completionRate.toFixed(0)}%`);

  console.log("\n================================");
}

function getBackup(): Task[] {
  return structuredClone(tasks);
}

// -----------------------------
// ☆ App ☆☆☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

// test empty list
console.log("\n--- Empty list ---");
displayTasks([]);
displayStatistics();

// create task
const firstTask = addTask(
  "Learn TypeScript",
  3,
  90,
  "Practice TypeScript fundamentals",
);

const secondTask = addTask(
  "Practice CSS",
  2,
  45,
  "Practice CSS Grid and Flexbox",
);

const thirdTask = addTask("Learn Git", 1, 30);

addTask("Building my devblog", 2, 120, "Build with Astro");

const fifthTask = addTask("Learn React", 3, 150);

//display all tasks
displayTasks(getTasks());

// find, update, register time and date
if (firstTask) {
  console.log(getTaskById(firstTask.id));

  updateTask(
    firstTask.id,
    "Learn intermediate TypeScript",
    2,
    190,
    "Practice objects and CRUD",
  );

  addSpentTime(firstTask.id, 30);
  addSpentTime(firstTask.id, 180);
  completeTask(firstTask.id);
}

// register time and compllete
if (secondTask) {
  addSpentTime(secondTask.id, 20);
  completeTask(secondTask.id);
}

// complete, reopen
if (thirdTask) {
  completeTask(thirdTask.id);
  reopenTask(thirdTask.id);
}

// remove task
if (fifthTask) {
  removeTask(fifthTask.id);
}

// search tasks
console.log("\n--- Search tasks ---");
displayTasks(searchTasks("learn"));
displayTasks(searchTasks("LEARN"));
displayTasks(searchTasks("typescript"));
displayTasks(searchTasks("whatever"));

//filter tasks
console.log("\n--- Completed tasks ---");
displayTasks(getCompletedTasks());

console.log("\n--- Pending tasks ---");
displayTasks(getPendingTasks());

// sort tasks
console.log("\n--- Sorted tasks ---");
displayTasks(getSortedTasks());

// test backup
const backupTasks = getBackup();
const backupTask = backupTasks[0];

if (backupTask) {
  backupTask.title = "Modified backup task";
}

console.log("\n--- Original tasks ---");
displayTasks();

console.log("\n--- Backup tasks ---");
displayTasks(backupTasks);

// test invalid task information
console.log("\n--- Validation ---");

addTask("", 2, 30);
addTask("    ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid time", 2, -10);

if (firstTask) {
  updateTask(firstTask.id, "", 2, 30);
  addSpentTime(firstTask.id, -10);
}

// test invalid id's
console.log(getTaskById("invalid-id"));

updateTask("invalid-id", "Unknown task", 2, 30);
completeTask("invalid-id");
reopenTask("invalid-id");
addSpentTime("invalid-id", 20);
removeTask("invalid-id");

// final result
console.log("\n--- Final task list ---");

displayTasks();
displayStatistics();
