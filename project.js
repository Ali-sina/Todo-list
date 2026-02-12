// src/modules/project.js
export function createProject(name) {
  return {
    id: crypto.randomUUID(),
    name,
    todos: [],

    addTodo(todo) {
      this.todos.push(todo);
    },

    removeTodo(todoId) {
      this.todos = this.todos.filter(todo => todo.id !== todoId);
    },
  };
}
