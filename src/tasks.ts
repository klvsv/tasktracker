import type { Task, Priority, TaskStatus } from "./types.js";
import { saveTasks } from "./storage.js";

const tasks: Task[] = [];

export function initializeTasks(initialTasks: Task[]): void {
  tasks.length = 0;
  tasks.push(...initialTasks);
}

export function validateTask(
  title: string,
  estimatedMinutes: number,
): string | null {
  if (title.trim() === "") {
    return "The task title cannot be empty.";
  }

  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    return "The estimated time must be more than 0";
  }

  if (!Number.isInteger(estimatedMinutes)) {
    return "Estimated minutes must be a whole number";
  }

  return null;
}

export function addTask(
  title: string,
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  const error = validateTask(title, estimatedMinutes);

  if (error !== null) {
    console.error(error);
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
  saveTasks(tasks);
  console.log(`Task added: ${task.title}`);

  return task;
}

export function getTasks(): Task[] {
  return tasks;
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function updateTask(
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

  const error = validateTask(title, estimatedMinutes);

  if (error !== null) {
    console.error(error);
    return;
  }

  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;
  saveTasks(tasks);

  console.log(`Task updated: ${task.title}`);
}

export function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.status = status;
  saveTasks(tasks);
  console.log(`Updated status: ${task.title} (${task.status})`);
}

export function addSpentTime(id: string, minutes: number): void {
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
  saveTasks(tasks);
  console.log(`Added ${minutes} minutes to: ${task.title}`);
}

export function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("Task not found");
    return;
  }

  const removedTask = tasks[index];

  tasks.splice(index, 1);
  saveTasks(tasks);
  console.log(`Task removed: ${removedTask.title}`);
}

export function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.title.toLowerCase().includes(searchQuery));
}

export function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

export function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

export function getPendingTasks(): Task[] {
  return tasks.filter((task) => task.status !== "completed");
}

export function getSortedTasks(): Task[] {
  return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

export function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}

export function getBackup(): Task[] {
  return structuredClone(tasks);
}
