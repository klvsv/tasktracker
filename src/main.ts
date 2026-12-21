// - - - - - - - - - - - - - - - -
// - Types - - - - - - - - - - - -
// - - - - - - - - - - - - - - - -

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

// - - - - - - - - - - - - - - - -
// - Data - - - - - - - - - - - -
// - - - - - - - - - - - - - - - -

const STORAGE_KEY = "task-tracker-tasks";
const tasks: Task[] = [];

let editingTaskId: string | null = null;

const searchInput = document.querySelector<HTMLInputElement>("#task-search");

const statusFilter =
  document.querySelector<HTMLSelectElement>("#status-filter");

const priorityFilter =
  document.querySelector<HTMLSelectElement>("#priority-filter");

// - - - - - - - - - - - - - - - -
// - Application logic - - - - - -
// - - - - - - - - - - - - - - - -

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
  saveTasks();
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
  saveTasks();

  console.log(`Task updated: ${task.title}`);
}

function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.status = status;
  saveTasks();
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
  saveTasks();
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
  saveTasks();
  console.log(`Task removed: ${removedTask.title}`);
}

function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.title.toLowerCase().includes(searchQuery));
}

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
      return "In progress";
    case "completed":
      return "Completed";
  }
}

function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}

function getBackup(): Task[] {
  return structuredClone(tasks);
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

function renderTasks(taskList: Task[] = tasks): void {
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

function renderApp(): void {
  const visibleTasks = getVisibleTasks();

  renderTasks(visibleTasks);
  renderStatistics();
}

// - - - - - - - - - - - - - - - -
// - Event handling - - - - - - -
// - - - - - - - - - - - - - - - -

function initializeFormEvents(): void {
  const newTaskButton =
    document.querySelector<HTMLButtonElement>("#new-task-button");

  const cancelTaskButton = document.querySelector<HTMLButtonElement>(
    "#cancel-task-button",
  );

  const formSection = document.querySelector<HTMLElement>("#task-form-section");

  const form = document.querySelector<HTMLFormElement>("#task-form");

  const titleInput = document.querySelector<HTMLInputElement>("#task-title");

  const descriptionInput =
    document.querySelector<HTMLTextAreaElement>("#task-description");

  const priorityInput =
    document.querySelector<HTMLSelectElement>("#task-priority");

  const estimatedMinutesInput = document.querySelector<HTMLInputElement>(
    "#task-estimated-minutes",
  );

  const formError = document.querySelector<HTMLParagraphElement>("#form-error");

  const taskList = document.querySelector<HTMLElement>("#task-list");

  const formHeading =
    document.querySelector<HTMLHeadingElement>("#form-heading");

  if (
    !newTaskButton ||
    !cancelTaskButton ||
    !formSection ||
    !form ||
    !titleInput ||
    !descriptionInput ||
    !priorityInput ||
    !estimatedMinutesInput ||
    !formError ||
    !taskList ||
    !formHeading
  ) {
    return;
  }

  const resetAndCloseForm = (): void => {
    editingTaskId = null;
    form.reset();
    formHeading.textContent = "New task";
    formError.textContent = "";
    formSection.hidden = true;
  };

  newTaskButton.disabled = false;
  form.noValidate = true;

  newTaskButton.addEventListener("click", () => {
    resetAndCloseForm();
    formSection.hidden = false;
  });

  cancelTaskButton.addEventListener("click", () => {
    resetAndCloseForm();
  });

  taskList.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const taskId = target.dataset.editId;

    if (!taskId) {
      return;
    }

    const task = getTaskById(taskId);

    if (!task) {
      return;
    }

    editingTaskId = task.id;

    titleInput.value = task.title;
    descriptionInput.value = task.description ?? "";
    priorityInput.value = task.priority;
    estimatedMinutesInput.value = String(task.estimatedMinutes);

    formHeading.textContent = "Edit task";
    formError.textContent = "";
    formSection.hidden = false;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const priority = priorityInput.value as Priority;
    const estimatedMinutes = Number(estimatedMinutesInput.value);

    formError.textContent = "";

    if (!validateTask(title, estimatedMinutes)) {
      formError.textContent =
        "Please enter a title and an estimated time greater than 0";
      return;
    }

    if (!Number.isInteger(estimatedMinutes)) {
      formError.textContent = "Please enter whole minutes";
      return;
    }

    if (editingTaskId !== null) {
      updateTask(editingTaskId, title, priority, estimatedMinutes, description);
    } else {
      addTask(title, priority, estimatedMinutes, description);
    }

    renderApp();
    resetAndCloseForm();
  });
}

function initializeEvents(): void {
  initializeFormEvents();

  if (searchInput) {
    searchInput.disabled = false;
    searchInput.addEventListener("input", () => {
      renderApp();
    });
  }

  if (statusFilter) {
    statusFilter.disabled = false;
    statusFilter.addEventListener("change", () => {
      renderApp();
    });
  }

  if (priorityFilter) {
    priorityFilter.disabled = false;
    priorityFilter.addEventListener("change", () => {
      renderApp();
    });
  }
}

// - - - - - - - - - - - - - - - -
// - Storage - - - - - - - - - - -
// - - - - - - - - - - - - - - - -

function saveTasks(): void {
  try {
    const json = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    console.log("Could not save tasks", error);
  }
}

function loadTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks === null) {
      return [];
    }

    const parsedTasks: unknown = JSON.parse(savedTasks);

    if (!Array.isArray(parsedTasks)) {
      return [];
    }

    return parsedTasks;
  } catch (error) {
    console.error("Could not load tasks", error);
    return [];
  }
}

// - - - - - - - - - - - - - - - -
// - Application - - - - - - - - -
// - - - - - - - - - - - - - - - -

tasks.push(...loadTasks());

initializeEvents();
renderApp();
