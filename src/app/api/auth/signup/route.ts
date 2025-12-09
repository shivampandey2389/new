import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectToDatabase } from '../../../../lib/mongodb'
import { User } from '../../../../models/User'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const { email, password, name } = body || {}

  if (!email || !password || !name) {
    return NextResponse.json({ error: 'Name, email, and password are required.' }, { status: 400 })
  }

  await connectToDatabase()

  const normalizedEmail = String(email).toLowerCase()
  const existing = await User.findOne({ email: normalizedEmail })
  if (existing) {
    return NextResponse.json({ error: 'User already exists.' }, { status: 409 })
  }

  const passwordHash = await bcrypt.hash(String(password), 10)
  const user = await User.create({
    email: normalizedEmail,
    name: String(name),
    passwordHash,
  })

  const token = Buffer.from(`${user.id}:${Date.now()}`).toString('base64')

  const res = NextResponse.json({
    token,
    user: { id: user.id, email: user.email, name: user.name },
  })

  res.cookies.set('auth_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })

  return res
}

