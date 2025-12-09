import TodoItem from './TodoItem'
import type { Todo } from '../types'

type Props = {
  todos: Todo[]
  toggleTodo: (id: string) => void
  removeTodo: (id: string) => void
  formatDue: (value?: string) => string
}

const TodoList = ({ todos, toggleTodo, removeTodo, formatDue }: Props) => {
  if (todos.length === 0) {
    return <ul className="todo-list">{<li className="empty">Nothing here yet.</li>}</ul>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          removeTodo={removeTodo}
          formatDue={formatDue}
        />
      ))}
    </ul>
  )
}

export default TodoList

