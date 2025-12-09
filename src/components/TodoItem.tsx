import type { Todo } from '../types'

type Props = {
  todo: Todo
  toggleTodo: (id: string) => void
  removeTodo: (id: string) => void
  formatDue: (value?: string) => string
}

const TodoItem = ({ todo, toggleTodo, removeTodo, formatDue }: Props) => {
  return (
    <li className={todo.completed ? 'completed' : ''}>
      <div className="todo-main">
        <label>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <span>{todo.text}</span>
        </label>
        <div className="meta">
          <span className={`pill priority ${todo.priority}`}>{todo.priority}</span>
          {todo.dueDate && (
            <span className="pill due" title={todo.dueDate}>
              Due {formatDue(todo.dueDate)}
            </span>
          )}
          {todo.tags.map((tag) => (
            <span key={tag} className="pill tag">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <button className="delete" onClick={() => removeTodo(todo.id)} aria-label="Delete">
        ✕
      </button>
    </li>
  )
}

export default TodoItem

