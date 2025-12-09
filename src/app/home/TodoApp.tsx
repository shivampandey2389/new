"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import Filters from '../../components/Filters'
import Helper from '../../components/Helper'
import TodoForm from '../../components/TodoForm'
import TodoList from '../../components/TodoList'
import { createId, formatDue, hydrateTodos, parseSmartInput, storageKey } from '../../utils/todoHelpers'
import type { Filter, Todo, Priority } from '../../types'

const TodoApp = () => {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const stored = localStorage.getItem(storageKey)
      if (!stored) return []
      const parsed = JSON.parse(stored) as Todo[]
      if (!Array.isArray(parsed)) return []
      return hydrateTodos(parsed)
    } catch {
      return []
    }
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    localStorage.setItem(storageKey, JSON.stringify(todos))
  }, [todos])

  const filteredTodos = useMemo(() => {
    const base =
      filter === 'active' ? todos.filter((t) => !t.completed) : filter === 'done' ? todos.filter((t) => t.completed) : todos
    const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 }
    return [...base].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
  }, [todos, filter])

  const remaining = todos.filter((t) => !t.completed).length

  const commitTodo = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return false
    const parsed = parseSmartInput(trimmed)
    if (!parsed.text) return false
    setTodos((prev) => [
      ...prev,
      {
        id: createId(),
        text: parsed.text,
        completed: false,
        priority: parsed.priority,
        dueDate: parsed.dueDate,
        tags: parsed.tags,
      },
    ])
    setText('')
    return true
  }

  const addTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    commitTodo(text)
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    )
  }

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.map((todo) => ({ ...todo, completed: true })))
  }

  const hasCompleted = todos.some((t) => t.completed)
  
  const handleLogout = async () => {
    const res = await fetch('/api/auth/logout')
    if (res.ok) {
      window.location.href = '/login'
    } else {
      console.error('Failed to logout')
    }
  }
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return
      const key = event.key.toLowerCase()
      if (key === 'n') {
        event.preventDefault()
        const created = commitTodo(text)
        if (!created) {
          inputRef.current?.focus()
        }
      }
      if (key === 'a') {
        setTodos((prev) => prev.map((todo) => ({ ...todo, completed: true })))
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [text])

  return (
    <div className="app">
      <header className="hero flex justify-between items-center">
        <div>
        <h1>Todo List</h1>
        <p>Keep track of what needs doing today.</p>
        </div>
        <button onClick={handleLogout}> LogOut </button>
      </header>
      <TodoForm text={text} setText={setText} onSubmit={addTodo} inputRef={inputRef} />

      <Filters filter={filter} setFilter={setFilter} remaining={remaining} />

      <TodoList todos={filteredTodos} toggleTodo={toggleTodo} removeTodo={removeTodo} formatDue={formatDue} />

      <div className="footer-actions">
        <button onClick={clearCompleted} disabled={!hasCompleted}>
          Clear completed
        </button>
      </div>

      <Helper />
    </div>
  )
}

export default TodoApp

