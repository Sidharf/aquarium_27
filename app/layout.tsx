import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aquarium',
  description: 'Interactive 3D Fish Tank',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
        {children}
      </body>
    </html>
  )
}
