// src/modules/storage.js
export function saveProjects(projects) {
  localStorage.setItem("projects", JSON.stringify(projects));
}


import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

export function loadProjects() {
  const data = localStorage.getItem("projects");
  if (!data) return null;

  const parsed = JSON.parse(data);

  // Rebuild factories (JSON loses methods!)
  return parsed.map(projectData => {
    const project = createProject(projectData.name);
    project.id = projectData.id;

    project.todos = projectData.todos.map(todoData => {
      const todo = createTodo(todoData);
      todo.id = todoData.id;
      todo.completed = todoData.completed;
      return todo;
    });

    return project;
  });
}
