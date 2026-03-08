'use client'

import dynamic from 'next/dynamic'

const AquariumScene = dynamic(() => import('../components/AquariumScene'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(180deg, #0a1628 0%, #0d2040 50%, #0a1830 100%)',
      color: '#3EC6B6',
      fontFamily: 'Inter, sans-serif',
      fontSize: '1.2rem',
      letterSpacing: '0.1em',
    }}>
      Loading Aquarium...
    </div>
  ),
})

export default function Home() {
  return (
    <main style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <AquariumScene />
    </main>
  )
}
