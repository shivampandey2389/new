import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Next Todo',
  description: 'Todo app with priorities, due dates, tags',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">{children}</body>
    </html>
  )
}

