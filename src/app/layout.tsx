import type { Metadata } from 'next'
import './globals.css'
import NavBar from '@/components/NavBar'

export const metadata: Metadata = {
  title: 'AI Teacher Assistant — AKademy38',
  description: 'Generate worksheets, answer keys, and student reports with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', background: 'var(--cream)' }}>
        <NavBar />
        <main style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1.5rem' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
