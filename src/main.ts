import { loadTasks } from "./storage.js";
import { initializeTasks } from "./tasks.js";
import { initializeEvents } from "./events.js";
import { renderApp } from "./render.js";

initializeTasks(loadTasks());
initializeEvents();
renderApp();
