import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Insurge AI Dashboard',
  description: 'AI-powered dashboard for conversations, credit usage, and analytics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
