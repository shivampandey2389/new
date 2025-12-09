import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectToDatabase } from '../../../../lib/mongodb'
import { User } from '../../../../models/User'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const { email, password } = body || {}

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 })
  }

  await connectToDatabase()

  const user = await User.findOne({ email: String(email).toLowerCase() })
  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 })
  }

  const ok = await bcrypt.compare(String(password), user.passwordHash)
  if (!ok) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 })
  }

  const token = Buffer.from(`${user.id}:${Date.now()}`).toString('base64')

  const res = NextResponse.json({
    token,
    user: { id: user.id, email: user.email, name: user.name },
  })

  res.cookies.set('auth_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })

  return res
}

