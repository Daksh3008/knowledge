import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Foundations — 3D Knowledge Graph',
  description: 'Explore 95+ AI/ML lessons in an interactive 3D space',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
