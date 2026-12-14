// -----------------------------
// ☆ Types ☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

type Priority = "low" | "medium" | "high";
type TaskStatus = "todo" | "in-progress" | "completed";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
}

// -----------------------------
// ☆ Data ☆☆☆☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

const tasks: Task[] = [];

// -----------------------------
// ☆ Functions ☆☆☆☆☆☆☆☆☆☆☆
// -----------------------------

function validateTask(title: string, estimatedMinutes: number): boolean {
  if (title.trim() === "") {
    console.log("The task title cannot be empty.");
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
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (!validateTask(title, estimatedMinutes)) {
    return undefined;
  }
  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description?.trim() || undefined,
    priority: priority,
    estimatedMinutes: estimatedMinutes,
    spentMinutes: 0,
    status: "todo",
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
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  if (!validateTask(title, estimatedMinutes)) {
    return;
  }

  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}

function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.status = status;
  console.log(`Updated status: ${task.title} (${task.status})`);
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

function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

function getPendingTasks(): Task[] {
  return tasks.filter((task) => task.status !== "completed");
}

function getSortedTasks(): Task[] {
  return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
  }
}

function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "To do";
    case "in-progress":
      return "In Progress";
    case "completed":
      return "Completed";
  }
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
        status,
        estimatedMinutes,
        spentMinutes,
        createdAt,
      } = task;

      const displayDescription = description ?? "No description provided";

      const priorityLabel = getPriorityLabel(priority);
      const statusLabel = getStatusLabel(status);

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

// test empty app
displayTasks([]);
displayStatistics();

// create tasks
const firstTask = addTask(
  "Learn TypeScript",
  "high",
  60,
  "Practice TypeScript fundamentals",
);

const secondTask = addTask("Practice CSS", "medium", 45);
const thirdTask = addTask("Learn Git", "low", 30);
const fourthTask = addTask("Build my devblog", "medium", 240);
const fifthTask = addTask("Learn React", "high", 190);

displayTasks(getTasks());

// find task, registe time, update status
if (firstTask) {
  console.log(getTaskById(firstTask.id));

  updateTaskStatus(firstTask.id, "in-progress");
  addSpentTime(firstTask.id, 30);
  addSpentTime(firstTask.id, 40);
  updateTaskStatus(firstTask.id, "completed");
}

// update tasks
if (secondTask) {
  updateTask(
    secondTask.id,
    "Practice modern CSS",
    "high",
    90,
    "Practice Grid and Flexbox",
  );

  addSpentTime(secondTask.id, 20);
  updateTaskStatus(secondTask.id, "in-progress");
}

// test status change
if (thirdTask) {
  updateTaskStatus(thirdTask.id, "in-progress");
  updateTaskStatus(thirdTask.id, "todo");
}

if (fourthTask) {
  updateTaskStatus(fourthTask.id, "completed");
}

// remove task

if (fifthTask) {
  removeTask(fifthTask.id);
}

// search task
console.log("\n--- Search tasks ---");
displayTasks(searchTasks("learn"));
displayTasks(searchTasks("LEARN"));
displayTasks(searchTasks("whatever"));

// filter tasks
console.log("\n--- To do ---");
displayTasks(getTasksByStatus("todo"));

console.log("\n--- In Progress ---");
displayTasks(getTasksByStatus("in-progress"));

console.log("\n--- Completed ---");
displayTasks(getCompletedTasks());

console.log("\n--- Pending ---");
displayTasks(getPendingTasks());

// sort tasks
console.log("\n--- Sorted tasks ---");
displayTasks(getSortedTasks());

console.log("\n--- Original task order ---");
displayTasks();

// test backup

const backupTasks = getBackup();
const backupTask = backupTasks[0];

if (backupTask) {
  backupTask.title = "Modified backed up task";
  backupTask.priority = "low";
  backupTask.status = "todo";
}

console.log("\n--- Original tasks ---");
displayTasks();

console.log("\n--- Backup tasks ---");
displayTasks(backupTasks);

// test invalid task info

console.log("\n--- Validation ---");

addTask("", "medium", 30);
addTask("     ", "medium", 30);
addTask("Invalid time", "medium", -10);
addTask("Zero estimated time", "medium", 0);
addTask("Invalid number", "medium", NaN);

// test invalid updates and spent time

if (firstTask) {
  updateTask(firstTask.id, "", "high", 60);
  updateTask(firstTask.id, "Invalid update", "high", -20);

  addSpentTime(firstTask.id, -10);
  addSpentTime(firstTask.id, 0);
  addSpentTime(firstTask.id, NaN);
}

// test invalid id
console.log("\n--- Invalid IDs ---");

console.log(getTaskById("invalid-id"));

updateTask("invalid-id", "Unknown task", "medium", 30);
updateTaskStatus("invalid-id", "completed");
addSpentTime("invalid-id", 20);
removeTask("invalid-id");

// final result
console.log("\n--- Final Task List ---");

displayTasks();
displayStatistics();
