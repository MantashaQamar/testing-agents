import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className={`todo-item ${todo.done ? 'done' : ''}`} data-testid="todo-item">
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span>{todo.text}</span>
      </label>
      <button className="delete-btn" aria-label={`Delete ${todo.text}`} onClick={() => onDelete(todo.id)}>
        ×
      </button>
    </li>
  );
}
