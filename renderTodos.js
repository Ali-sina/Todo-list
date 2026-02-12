// src/dom/renderTodos.js
import { getActiveProject } from "./modules/appLogic.js";
import { saveProjects } from "./modules/storage.js";
import { getProjects } from "./modules/appLogic.js";

export function renderTodos() {
  const container = document.querySelector("#todos");
  container.innerHTML = "";

  const project = getActiveProject();

  project.todos.forEach(todo => {
    const div = document.createElement("div");
    div.classList.add("todo", todo.priority);

   

    div.addEventListener("click", () => {
      // expand details
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      project.removeTodo(todo.id);
      saveProjects(getProjects());
      renderTodos();
    });

    div.appendChild(deleteBtn);
    container.appendChild(div);
  });
}
