const appName: string = "Task Tracker";
const appVersion: string = "1.0.0";
const taskTitle: string = "Learn TypeScript";
const taskDescription: string = "Practice TypeScript fundamentals";

let priority: number = 2;
let estimatedMinutes: number = 60;
let spentMinutes: number = 30;
let isCompleted: boolean = false;

const timeUsed: number = (spentMinutes / estimatedMinutes) * 100;
let remainingTime: number = estimatedMinutes - spentMinutes;
let exceededTime: number;

if (remainingTime < 0) {
  remainingTime = 0;
}

if (spentMinutes > estimatedMinutes) {
  exceededTime = spentMinutes - estimatedMinutes;
} else {
  exceededTime = 0;
}

let priorityLabel: string;

switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;

  case 2:
    priorityLabel = "Medium";
    break;

  case 3:
    priorityLabel = "High";
    break;

  default:
    priorityLabel = "Unknown";
}

const statusLabel: string = isCompleted ? "Completed" : "Not completed";

const displayTitle: string = taskTitle || "Untitled task";
const displayDescription: string = taskDescription || "No description provided";

console.log(`
    ==================================
    ${appName} - Version: ${appVersion}
    ==================================
    Title: ${displayTitle}
    Description: ${displayDescription}

    Priority: ${priorityLabel}
    Status: ${statusLabel}

    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    TIME INFORMATION
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

    Estimated time: ${estimatedMinutes} minutes
    Spent time: ${spentMinutes} minutes
    Remaining time: ${remainingTime} minutes
    Exceeded time: ${exceededTime} minutes
    Time used: ${timeUsed.toFixed(1)}%
    ==================================
    `);

if (priority === 3 && !isCompleted) {
  console.log(`
    Warning: 
    This task has high priority!
    `);
}

if (spentMinutes > estimatedMinutes) {
  console.log(`
    Warning: 
    Estimated time is exceeded!
    `);
}

if (spentMinutes === estimatedMinutes && !isCompleted) {
  console.log(`
    Warning: 
    No estimated time remaining!
    `);
}

if (isCompleted) {
  console.log(`
    Great job! 
    This task is completed!
    `);
}
