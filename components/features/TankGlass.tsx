'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface Props {
  filterOn: boolean
}

export default function TankGlass({ filterOn }: Props) {
  const scumRef = useRef<THREE.Mesh>(null!)
  const scumOpacityRef = useRef(0)
  const scumTimeRef = useRef(0)

  useFrame((_, delta) => {
    if (!filterOn) {
      // Accumulate scum over 10 seconds
      scumTimeRef.current = Math.min(scumTimeRef.current + delta, 10)
      scumOpacityRef.current = scumTimeRef.current / 10
    } else {
      // Clear scum when filter is on
      scumTimeRef.current = Math.max(0, scumTimeRef.current - delta * 2)
      scumOpacityRef.current = scumTimeRef.current / 10
    }

    if (scumRef.current) {
      const mat = scumRef.current.material as THREE.MeshStandardMaterial
      mat.opacity = scumOpacityRef.current * 0.7
    }
  })

  return (
    <group>
      {/* Front glass - transparent */}
      <mesh position={[0, 0, 2.1]}>
        <planeGeometry args={[10, 7]} />
        <meshPhysicalMaterial
          color="#88ccff"
          transparent
          opacity={0.08}
          roughness={0}
          metalness={0}
          transmission={0.95}
          thickness={0.05}
          reflectivity={0.3}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Green scum layer on front glass */}
      <mesh ref={scumRef} position={[0, 0, 2.12]}>
        <planeGeometry args={[10, 7]} />
        <meshStandardMaterial
          color="#2d7a2d"
          transparent
          opacity={0}
          roughness={0.9}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
