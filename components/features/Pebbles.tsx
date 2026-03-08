'use client'

import { useMemo } from 'react'
import * as THREE from 'three'

const PEBBLE_COUNT = 120

export default function Pebbles() {
  const pebbles = useMemo(() => {
    const items = []
    for (let i = 0; i < PEBBLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 9
      const z = (Math.random() - 0.5) * 3.5
      const scale = 0.05 + Math.random() * 0.2
      const rx = Math.random() * Math.PI
      const ry = Math.random() * Math.PI
      const rz = Math.random() * Math.PI

      // Tan/sandy colors
      const hue = 30 + Math.random() * 20
      const sat = 15 + Math.random() * 20
      const light = 45 + Math.random() * 25
      const color = `hsl(${hue}, ${sat}%, ${light}%)`

      // Randomize rock shape (use sphere/ellipsoid variants)
      const rx2 = 0.5 + Math.random() * 0.5
      const ry2 = 0.4 + Math.random() * 0.4
      const rz2 = 0.5 + Math.random() * 0.5

      items.push({ x, z, scale, rx, ry, rz, color, rx2, ry2, rz2 })
    }
    return items
  }, [])

  return (
    <group position={[0, -3.3, 0]}>
      {/* Sand base */}
      <mesh receiveShadow>
        <boxGeometry args={[10, 0.25, 4]} />
        <meshStandardMaterial
          color="#b8a070"
          roughness={0.95}
          metalness={0.02}
        />
      </mesh>

      {/* Individual pebbles */}
      {pebbles.map((p, i) => (
        <mesh
          key={i}
          position={[p.x, 0.1 + p.scale * 0.3, p.z]}
          rotation={[p.rx, p.ry, p.rz]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[p.scale, 7, 5]} />
          <meshStandardMaterial
            color={p.color}
            roughness={0.85}
            metalness={0.05}
          />
        </mesh>
      ))}

      {/* Larger feature rocks */}
      {[
        { x: 1.5, z: -0.5, s: 0.35, c: '#c4a97d' },
        { x: -0.8, z: 0.8, s: 0.28, c: '#b8956a' },
        { x: 2.8, z: 0.3, s: 0.22, c: '#d4b888' },
        { x: -2.5, z: -0.6, s: 0.3, c: '#c0a070' },
        { x: 0.5, z: -1.2, s: 0.25, c: '#bba06b' },
      ].map((r, i) => (
        <mesh
          key={`big-${i}`}
          position={[r.x, 0.15, r.z]}
          rotation={[Math.random(), Math.random(), Math.random()]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[r.s, 0]} />
          <meshStandardMaterial
            color={r.c}
            roughness={0.9}
            metalness={0.03}
          />
        </mesh>
      ))}
    </group>
  )
}
