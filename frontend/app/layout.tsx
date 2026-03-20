import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Distinctive Brands Mission Control',
  description: 'Central hub for all Distinctive Brands operations',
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
