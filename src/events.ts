import { addTask, getTaskById, updateTask, validateTask } from "./tasks.js";

import {
  renderApp,
  openTaskForm,
  closeTaskForm,
  showFormError,
  getEditingTaskId,
} from "./render.js";

// Form events

function initializeFormEvents(): void {
  const newTaskButton =
    document.querySelector<HTMLButtonElement>("#new-task-button");

  const cancelTaskButton = document.querySelector<HTMLButtonElement>(
    "#cancel-task-button",
  );

  const form = document.querySelector<HTMLFormElement>("#task-form");

  const titleInput = document.querySelector<HTMLInputElement>("#task-title");

  const descriptionInput =
    document.querySelector<HTMLTextAreaElement>("#task-description");

  const priorityInput =
    document.querySelector<HTMLSelectElement>("#task-priority");

  const estimatedMinutesInput = document.querySelector<HTMLInputElement>(
    "#task-estimated-minutes",
  );

  const taskList = document.querySelector<HTMLElement>("#task-list");

  if (
    !newTaskButton ||
    !cancelTaskButton ||
    !form ||
    !titleInput ||
    !descriptionInput ||
    !priorityInput ||
    !estimatedMinutesInput ||
    !taskList
  ) {
    return;
  }

  newTaskButton.disabled = false;

  newTaskButton.addEventListener("click", () => {
    openTaskForm();
  });

  cancelTaskButton.addEventListener("click", () => {
    closeTaskForm();
  });

  // Edit task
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

    if (task) {
      openTaskForm(task);
    }
  });

  // submit form
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const priority = priorityInput.value;
    const estimatedMinutes = estimatedMinutesInput.valueAsNumber;

    showFormError("");

    if (priority !== "low" && priority !== "medium" && priority !== "high") {
      showFormError("Invalid priority");
      return;
    }

    const error = validateTask(title, estimatedMinutes);

    if (error !== null) {
      showFormError(error);
      return;
    }

    const editingTaskId = getEditingTaskId();

    if (editingTaskId !== null) {
      if (!getTaskById(editingTaskId)) {
        showFormError("Task no longer exists");
        return;
      }

      updateTask(editingTaskId, title, priority, estimatedMinutes, description);
    } else {
      addTask(title, priority, estimatedMinutes, description);
    }

    renderApp();
    closeTaskForm();
  });
}

// filter events
function initializeFilterEvents(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");

  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");

  const priorityFilter =
    document.querySelector<HTMLSelectElement>("#priority-filter");

  if (searchInput) {
    searchInput.disabled = false;
    searchInput.addEventListener("input", renderApp);
  }

  if (statusFilter) {
    statusFilter.disabled = false;
    statusFilter.addEventListener("change", renderApp);
  }

  if (priorityFilter) {
    priorityFilter.disabled = false;
    priorityFilter.addEventListener("change", renderApp);
  }
}

// Initilize events

export function initializeEvents(): void {
  initializeFormEvents();
  initializeFilterEvents();
}
