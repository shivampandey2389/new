import bcrypt from 'bcryptjs'

export type UserRecord = {
  id: string
  email: string
  name: string
  passwordHash: string
}

const users: UserRecord[] = []

const seedUsers = () => {
  if (users.length > 0) return
  users.push(
    {
      id: '1',
      email: 'user@example.com',
      name: 'Demo User',
      passwordHash: bcrypt.hashSync('password123', 10),
    },
    {
      id: '2',
      email: 'admin@example.com',
      name: 'Admin User',
      passwordHash: bcrypt.hashSync('admin123', 10),
    },
  )
}
seedUsers()

export const findUserByEmail = (email: string) =>
  users.find((u) => u.email.toLowerCase() === email.toLowerCase())

export const createUser = async (params: { email: string; name: string; password: string }) => {
  const passwordHash = await bcrypt.hash(params.password, 10)
  const user: UserRecord = {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `user-${Date.now().toString(36)}`,
    email: params.email.toLowerCase(),
    name: params.name,
    passwordHash,
  }
  users.push(user)
  return user
}

export const verifyPassword = async (user: UserRecord, password: string) =>
  bcrypt.compare(password, user.passwordHash)

