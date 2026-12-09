const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS Grid",
  "Build my own portfolio site",
  "Keep committing to GitHub",
  "Learn React",
];

const newTask: string = "Learn Git";
console.log(tasks);

if (!tasks.includes(newTask) && newTask !== "") {
  tasks.push(newTask);
  console.log(`Task added: ${newTask}`);
} else if (newTask === "") {
  console.log("Task title cannot be empty!");
} else {
  console.log(`'${newTask}' already exists in the list.`);
}
