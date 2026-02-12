// src/index.js
import { createProject } from "./modules/project.js";
import { createTodo } from "./modules/todo.js";
import { initApp, getProjects } from "./modules/applogic.js";
import { saveProjects, loadProjects } from "./modules/storage.js";
import { renderProjects } from "./dom/renderProjects.js";
import { renderTodos } from "./dom/renderTodos.js";

const storedProjects = loadProjects();

if (storedProjects) {
  initApp(storedProjects[0]);
} else {
  const defaultProject = createProject("Inbox");
  initApp(defaultProject);

  const sampleTodo = createTodo({
    title: "Welcome!",
    description: "This is your first todo",
    priority: "high",
  });

  defaultProject.addTodo(sampleTodo);
  saveProjects(getProjects());
}

renderProjects();
renderTodos();


const projectBtn = document.querySelector("#projects");
const todoBtn = document.querySelector("#todos");


projectBtn.addEventListener("click" , createProject );
todoBtn.addEventListener("click" , createTodo );



