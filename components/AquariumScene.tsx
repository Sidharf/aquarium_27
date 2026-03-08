'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, Stars } from '@react-three/drei'
import { Suspense, useState } from 'react'
import TankEnvironment from './features/TankEnvironment'
import Waterline from './features/Waterline'
import Pebbles from './features/Pebbles'
import TankFilter from './features/TankFilter'
import BlueFish from './features/BlueFish'
import OrangeFish from './features/OrangeFish'
import Shipwreck from './features/Shipwreck'
import Plant from './features/Plant'
import TankGlass from './features/TankGlass'

export default function AquariumScene() {
  const [filterOn, setFilterOn] = useState(true)

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a1628' }}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        {/* Scene background color */}
        <color attach="background" args={['#001428']} />

        <Suspense fallback={null}>
          {/* Ambient + directional lighting - brighter for visibility */}
          <ambientLight intensity={0.8} color="#6abaff" />
          <directionalLight
            position={[5, 8, 5]}
            intensity={2.0}
            color="#ffffff"
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <directionalLight position={[-5, 5, 3]} intensity={1.0} color="#88ccff" />
          <pointLight position={[-3, 2, 3]} intensity={1.5} color="#5DA9FF" />
          <pointLight position={[3, 2, 3]} intensity={1.5} color="#3EC6B6" />
          <pointLight position={[0, 4, 2]} intensity={2.0} color="#aaddff" />
          <pointLight position={[0, -2, 2]} intensity={0.8} color="#4488aa" />

          {/* Caustics-like subtle lighting from top */}
          <spotLight
            position={[0, 8, 0]}
            angle={0.6}
            penumbra={0.8}
            intensity={3}
            color="#aaddff"
            castShadow
          />

          {/* Tank structure */}
          <TankEnvironment />
          <TankGlass filterOn={filterOn} />

          {/* Water surface */}
          <Waterline />

          {/* Bottom layer */}
          <Pebbles />

          {/* Objects */}
          <Shipwreck />
          <Plant />

          {/* Fish */}
          <BlueFish />
          <OrangeFish />

          {/* Filter - top left region */}
          <TankFilter filterOn={filterOn} onToggle={() => setFilterOn(v => !v)} />

          <Stars radius={100} depth={50} count={500} factor={2} fade />
        </Suspense>
      </Canvas>
    </div>
  )
}
