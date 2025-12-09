import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import TodoApp from './home/TodoApp'

export default function Page() {
  const token = cookies().get('auth_token')?.value
  if (!token) {
    redirect('/login')
  }

  return (
    <main>
      <TodoApp />
    </main>
  )
}

