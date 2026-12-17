// Plain JavaScript utilities (intentionally JS, not TS).

export function filterTodos(todos, filter) {
  if (filter === 'active') return todos.filter((t) => !t.done);
  if (filter === 'done') return todos.filter((t) => t.done);
  return todos;
}

export function countRemaining(todos) {
  return todos.filter((t) => !t.done).length;
}

export function isValidTodo(text) {
  return typeof text === 'string' && text.trim().length > 0;
}
