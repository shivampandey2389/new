import type { Priority, Todo } from '../types'

export const storageKey = 'todo-app-items'

export const createId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `todo-${Date.now().toString(36)}`

export const parseSmartInput = (raw: string) => {
  const tokens = raw.trim().split(/\s+/)
  const tags: string[] = []
  let priority: Priority = 'medium'
  let dueDate: string | undefined

  const today = new Date()
  const asISODate = (date: Date) => date.toISOString().slice(0, 10)

  const remainingTokens = tokens.filter((token) => {
    const lower = token.toLowerCase()

    if (lower === '!high' || lower === '!h' || lower === '!!') {
      priority = 'high'
      return false
    }
    if (lower === '!low' || lower === '!l') {
      priority = 'low'
      return false
    }
    if (lower === '!med' || lower === '!m' || lower === '!medium') {
      priority = 'medium'
      return false
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(lower)) {
      dueDate = lower
      return false
    }
    if (lower === 'today') {
      dueDate = asISODate(today)
      return false
    }
    if (lower === 'tomorrow' || lower === 'tmr') {
      const next = new Date(today)
      next.setDate(today.getDate() + 1)
      dueDate = asISODate(next)
      return false
    }

    if (lower.startsWith('#') && lower.length > 1) {
      tags.push(lower.slice(1))
      return false
    }

    return true
  })

  const textOnly = remainingTokens.join(' ').trim()
  return { text: textOnly, priority, dueDate, tags }
}

export const formatDue = (value?: string) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
}

export const hydrateTodos = (raw: unknown): Todo[] => {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => {
    const todo = item as Todo
    return {
      ...todo,
      completed: Boolean(todo.completed),
      priority: todo.priority ?? 'medium',
      dueDate: todo.dueDate,
      tags: Array.isArray(todo.tags) ? todo.tags : [],
    }
  })
}

