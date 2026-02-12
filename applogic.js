// src/modules/appLogic.js
import { createProject } from "./project.js";

let projects = [];
let activeProjectId = null;

export function initApp(defaultProject) {
  projects = [defaultProject];
  activeProjectId = defaultProject.id;
}

export function getProjects() {
  return projects;
}

export function getActiveProject() {
  return projects.find(p => p.id === activeProjectId);
}

export function setActiveProject(projectId) {
  activeProjectId = projectId;
}

export function addProject(project) {
  projects.push(project);
}
