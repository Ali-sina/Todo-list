// src/dom/renderProjects.js
import { setActiveProject, getProjects } from "./src/modules/applogic.js";
import { renderTodos } from "./renderTodos.js";

export function renderProjects() {
  const sidebar = document.querySelector("#projects");
  sidebar.innerHTML = "";

  getProjects().forEach(project => {
    const btn = document.createElement("button");
    btn.textContent = project.name;

    btn.addEventListener("click", () => {
      setActiveProject(project.id);
      renderTodos();
    });

    sidebar.appendChild(btn);
  });
}
