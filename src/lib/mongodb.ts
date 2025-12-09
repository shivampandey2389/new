import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.warn('[mongodb] MONGODB_URI is not set. API routes requiring DB will fail.')
}

type ConnectionCache = {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

const globalWithMongoose = global as typeof globalThis & {
  _mongooseCache?: ConnectionCache
}

const cache: ConnectionCache =
  globalWithMongoose._mongooseCache ?? { conn: null, promise: null }

export async function connectToDatabase() {
  if (cache.conn) return cache.conn
  if (!cache.promise) {
    if (!MONGODB_URI) throw new Error('Missing MONGODB_URI')
    cache.promise = mongoose.connect(MONGODB_URI).then((mongooseInstance) => mongooseInstance)
  }
  cache.conn = await cache.promise
  globalWithMongoose._mongooseCache = cache
  return cache.conn
}

