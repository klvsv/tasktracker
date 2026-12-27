import type { Task, Priority, TaskStatus } from "./types.js";

import {
  getTasks,
  getTaskCount,
  getTasksByStatus,
  getCompletedTasks,
  searchTasks,
  updateTaskStatus,
  removeTask,
} from "./tasks.js";

let editingTaskId: string | null = null;

const searchInput = document.querySelector<HTMLInputElement>("#task-search");

const statusFilter =
  document.querySelector<HTMLSelectElement>("#status-filter");

const priorityFilter =
  document.querySelector<HTMLSelectElement>("#priority-filter");

function getVisibleTasks(): Task[] {
  const query = searchInput?.value.trim() ?? "";
  const status = statusFilter?.value ?? "all";
  const priority = priorityFilter?.value ?? "all";

  let visibleTasks = searchTasks(query);

  if (status !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.status === status);
  }

  if (priority !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.priority === priority);
  }

  return visibleTasks;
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
      return "In progress";
    case "completed":
      return "Completed";
  }
}

// - - - - - - - - - - - - - - - -
// - Rendering - - - - - - - - - -
// - - - - - - - - - - - - - - - -

function createTaskCard(task: Task): HTMLLIElement {
  const taskCard = document.createElement("li");

  taskCard.classList.add("task-card");
  taskCard.dataset.taskId = task.id;

  const header = document.createElement("div");
  header.classList.add("task-header");

  const content = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = task.title;

  const description = document.createElement("p");
  description.classList.add("task-description");
  description.textContent = task.description ?? "No description provided";

  content.append(title, description);
  header.append(content);
  taskCard.append(header);

  const meta = document.createElement("div");
  meta.classList.add("task-meta");

  const priority = document.createElement("span");
  priority.classList.add("badge", `priority-${task.priority}`);
  priority.textContent = `${getPriorityLabel(task.priority)} priority`;

  const status = document.createElement("span");
  status.classList.add("badge", `status-${task.status}`);
  status.textContent = getStatusLabel(task.status);

  meta.append(priority, status);
  taskCard.append(meta);

  const time = document.createElement("div");
  time.classList.add("task-time");

  let remainingMinutes = task.estimatedMinutes - task.spentMinutes;
  let exceededMinutes = 0;

  if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes;
    remainingMinutes = 0;
  }

  const estimated = document.createElement("span");
  estimated.textContent = `Estimated: ${task.estimatedMinutes} min`;

  const spent = document.createElement("span");
  spent.textContent = `Spent: ${task.spentMinutes} min`;

  const remaining = document.createElement("span");
  remaining.textContent = `Remaining: ${remainingMinutes} min`;

  time.append(estimated, spent, remaining);

  if (exceededMinutes > 0) {
    const exceeded = document.createElement("span");
    exceeded.classList.add("time-exceeded");
    exceeded.textContent = `Exceeded: ${exceededMinutes} min`;

    time.append(exceeded);
  }

  taskCard.append(time);

  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  const statusSelect = document.createElement("select");
  statusSelect.setAttribute("aria-label", `Status for ${task.title}`);

  const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

  for (const statusValue of statuses) {
    const option = document.createElement("option");

    option.value = statusValue;
    option.textContent = getStatusLabel(statusValue);
    option.selected = statusValue === task.status;

    statusSelect.append(option);
  }

  statusSelect.addEventListener("change", () => {
    const newStatus = statusSelect.value;

    if (
      newStatus === "todo" ||
      newStatus === "in-progress" ||
      newStatus === "completed"
    ) {
      updateTaskStatus(task.id, newStatus);
      renderApp();
    }
  });

  const editButton = document.createElement("button");

  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.classList.add("button");

  editButton.dataset.editId = task.id;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("button", "button-danger");

  deleteButton.addEventListener("click", () => {
    removeTask(task.id);
    renderApp();
  });

  actions.append(statusSelect, editButton, deleteButton);
  taskCard.append(actions);

  return taskCard;
}

function renderTasks(taskList: Task[] = getTasks()): void {
  const taskListElement = document.querySelector("#task-list");
  const emptyState = document.querySelector<HTMLElement>("#empty-state");
  const taskCount = document.querySelector("#task-count");

  if (!taskListElement || !emptyState) {
    return;
  }

  taskListElement.replaceChildren();

  emptyState.hidden = taskList.length !== 0;

  if (taskCount) {
    taskCount.textContent = `${taskList.length} ${taskList.length === 1 ? "task" : "tasks"}`;
  }

  taskList.forEach((task) => {
    const taskCard = createTaskCard(task);

    taskListElement.append(taskCard);
  });
}

function renderStatistics(): void {
  const totalTasks = getTaskCount();
  const todoTasks = getTasksByStatus("todo").length;
  const inProgressTasks = getTasksByStatus("in-progress").length;
  const completedTasks = getCompletedTasks().length;

  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const totalElement = document.querySelector("#total-tasks");
  const todoElement = document.querySelector("#todo-tasks");
  const inProgressElement = document.querySelector("#in-progress-tasks");
  const completedElement = document.querySelector("#completed-tasks");
  const completionRateElement = document.querySelector("#completion-rate");

  const completionProgress = document.querySelector<HTMLProgressElement>(
    "#completion-progress",
  );

  if (totalElement) {
    totalElement.textContent = String(totalTasks);
  }

  if (todoElement) {
    todoElement.textContent = String(todoTasks);
  }

  if (inProgressElement) {
    inProgressElement.textContent = String(inProgressTasks);
  }

  if (completedElement) {
    completedElement.textContent = String(completedTasks);
  }

  if (completionRateElement) {
    completionRateElement.textContent = `${completionRate}%`;
  }

  if (completionProgress) {
    completionProgress.value = completionRate;
    completionProgress.textContent = `${completionRate}%`;
  }
}

export function renderApp(): void {
  const visibleTasks = getVisibleTasks();

  renderTasks(visibleTasks);
  renderStatistics();
}

export function getEditingTaskId(): string | null {
  return editingTaskId;
}

export function showFormError(message: string): void {
  const formError = document.querySelector<HTMLParagraphElement>("#form-error");

  if (formError) {
    formError.textContent = message;
  }
}

export function closeTaskForm(): void {
  const form = document.querySelector<HTMLFormElement>("#task-form");

  const formSection = document.querySelector<HTMLElement>("#task-form-section");

  const formHeading =
    document.querySelector<HTMLHeadingElement>("#form-heading");

  if (!form || !formSection || !formHeading) {
    return;
  }

  editingTaskId = null;

  form.reset();
  formHeading.textContent = "New task";
  formSection.hidden = true;

  showFormError("");
}

export function openTaskForm(task?: Task): void {
  const formSection = document.querySelector<HTMLElement>("#task-form-section");

  const formHeading =
    document.querySelector<HTMLHeadingElement>("#form-heading");

  const titleInput = document.querySelector<HTMLInputElement>("#task-title");

  const descriptionInput =
    document.querySelector<HTMLTextAreaElement>("#task-description");

  const priorityInput =
    document.querySelector<HTMLSelectElement>("#task-priority");

  const estimatedMinutesInput = document.querySelector<HTMLInputElement>(
    "#task-estimated-minutes",
  );

  if (
    !formSection ||
    !formHeading ||
    !titleInput ||
    !descriptionInput ||
    !priorityInput ||
    !estimatedMinutesInput
  ) {
    return;
  }

  closeTaskForm();

  if (task) {
    editingTaskId = task.id;

    titleInput.value = task.title;
    descriptionInput.value = task.description ?? "";
    priorityInput.value = task.priority;
    estimatedMinutesInput.value = String(task.estimatedMinutes);

    formHeading.textContent = "Edit task";
  }

  formSection.hidden = false;
}
