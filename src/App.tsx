import { useState } from 'react';
import type { Todo, Filter } from './types';
import { filterTodos, countRemaining } from './utils/helpers';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

const FILTERS: Filter[] = ['all', 'active', 'done'];

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string) =>
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
  const toggleTodo = (id: number) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id: number) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const visible = filterTodos(todos, filter);

  return (
    <main className="app">
      <h1>Todo Test App</h1>
      <TodoForm onAdd={addTodo} />
      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <ul className="todo-list">
        {visible.map((t) => (
          <TodoItem key={t.id} todo={t} onToggle={toggleTodo} onDelete={deleteTodo} />
        ))}
      </ul>
      <p className="count" data-testid="count">{countRemaining(todos)} items left</p>
    </main>
  );
}
