import type { Todo, Filter } from '../types';

export function filterTodos(todos: Todo[], filter: Filter): Todo[];
export function countRemaining(todos: Todo[]): number;
export function isValidTodo(text: string): boolean;
