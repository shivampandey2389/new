export type Priority = 'low' | 'medium' | 'high'
export type Filter = 'all' | 'active' | 'done'

export type Todo = {
  id: string
  text: string
  completed: boolean
  priority: Priority
  dueDate?: string
  tags: string[]
}

