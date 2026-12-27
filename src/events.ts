import {
  addTask,
  getTaskById,
  getTasks,
  initializeTasks,
  updateTask,
  validateTask,
} from "./tasks.js";

import {
  renderApp,
  openTaskForm,
  closeTaskForm,
  showFormError,
  getEditingTaskId,
} from "./render.js";

import { fetchExampleTasks } from "./api.js";
import { saveTasks } from "./storage.js";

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

// example tasks

function initializeExampleTasksEvents(): void {
  const button = document.querySelector<HTMLButtonElement>(
    "#load-example-tasks-button",
  );

  const feedback = document.querySelector<HTMLElement>("#feedback-message");

  if (!button || !feedback) {
    return;
  }

  button.addEventListener("click", async () => {
    if (getTasks().length > 0) {
      feedback.textContent = "Tasks already exist.";
      return;
    }

    button.disabled = true;
    button.textContent = "Loading...";
    feedback.textContent = "";

    try {
      const exampleTasks = await fetchExampleTasks();

      if (getTasks().length > 0) {
        feedback.textContent = "Tasks already exist.";
        return;
      }

      if (!saveTasks(exampleTasks)) {
        throw new Error("Could not save example tasks");
      }

      initializeTasks(exampleTasks);

      renderApp();

      feedback.textContent = "Example tasks loaded successfully!";
    } catch (error) {
      console.error(error);

      feedback.textContent = "Could not load example tasks.";
    } finally {
      button.disabled = false;
      button.textContent = "Load example tasks";
    }
  });
}

// Initilize events

export function initializeEvents(): void {
  initializeFormEvents();
  initializeFilterEvents();
  initializeExampleTasksEvents();
}
