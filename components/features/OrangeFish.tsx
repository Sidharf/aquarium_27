'use client'

import { useRef, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Clownfish - orange with white stripes, stays near bottom-right near plant
export default function OrangeFish() {
  const groupRef = useRef<THREE.Group>(null!)
  const tailRef = useRef<THREE.Group>(null!)
  const timeRef = useRef(0)
  const posRef = useRef(new THREE.Vector3(2.5, -2.5, 0.5))
  const dirRef = useRef(new THREE.Vector3(-0.3, 0.1, 0.1))
  const dirChangeRef = useRef(2 + Math.random() * 3)

  const changeDirection = useCallback(() => {
    // Stay in bottom-right region
    const angle = Math.PI + (Math.random() - 0.5) * Math.PI * 0.8
    dirRef.current.set(
      Math.cos(angle) * 0.8,
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.3
    ).normalize()
    dirChangeRef.current = 2 + Math.random() * 4
  }, [])

  useFrame((_, delta) => {
    timeRef.current += delta
    dirChangeRef.current -= delta
    if (dirChangeRef.current <= 0) changeDirection()

    posRef.current.addScaledVector(dirRef.current, 0.3 * delta)

    // Keep in bottom-right region
    if (posRef.current.x < 1.0 || posRef.current.x > 4.5) {
      dirRef.current.x *= -1
      posRef.current.x = THREE.MathUtils.clamp(posRef.current.x, 1.0, 4.5)
    }
    if (posRef.current.y < -3.0 || posRef.current.y > -1.5) {
      dirRef.current.y *= -1
      posRef.current.y = THREE.MathUtils.clamp(posRef.current.y, -3.0, -1.5)
    }
    if (Math.abs(posRef.current.z) > 1.5) {
      dirRef.current.z *= -1
      posRef.current.z = THREE.MathUtils.clamp(posRef.current.z, -1.5, 1.5)
    }

    if (groupRef.current) {
      groupRef.current.position.copy(posRef.current)
      const angle = Math.atan2(dirRef.current.x, dirRef.current.z)
      groupRef.current.rotation.y = angle
      groupRef.current.rotation.z = dirRef.current.y * -0.4
    }

    // Tail wag
    if (tailRef.current) {
      tailRef.current.rotation.y = Math.sin(timeRef.current * 4) * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      {/* Body - orange */}
      <mesh castShadow>
        <sphereGeometry args={[0.28, 14, 10]} />
        <meshStandardMaterial
          color="#FF6B00"
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* White stripe 1 (front) */}
      <mesh position={[0, 0, 0.2]} scale={[0.9, 1.1, 0.15]}>
        <sphereGeometry args={[0.28, 10, 8]} />
        <meshStandardMaterial
          color="white"
          roughness={0.5}
        />
      </mesh>

      {/* White stripe 2 (middle) */}
      <mesh position={[0, 0, -0.05]} scale={[0.95, 1.05, 0.12]}>
        <sphereGeometry args={[0.28, 10, 8]} />
        <meshStandardMaterial
          color="white"
          roughness={0.5}
        />
      </mesh>

      {/* Black outlines (thin) */}
      <mesh scale={[1.01, 1.01, 1.01]}>
        <sphereGeometry args={[0.28, 14, 10]} />
        <meshStandardMaterial
          color="#222"
          wireframe={false}
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.03, 0.24]} castShadow>
        <sphereGeometry args={[0.2, 12, 10]} />
        <meshStandardMaterial color="#FF6B00" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Left eye */}
      <group position={[-0.12, 0.09, 0.35]}>
        <mesh>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color="white" roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </group>

      {/* Right eye */}
      <group position={[0.12, 0.09, 0.35]}>
        <mesh>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color="white" roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </group>

      {/* Dorsal fin */}
      <mesh position={[0, 0.3, 0]} rotation={[0.1, 0, 0]} castShadow>
        <coneGeometry args={[0.1, 0.3, 4]} />
        <meshStandardMaterial color="#FF8C00" roughness={0.5} transparent opacity={0.85} />
      </mesh>

      {/* Pectoral fins */}
      <mesh position={[-0.28, -0.05, 0.08]} rotation={[0, 0, -0.9]} castShadow>
        <coneGeometry args={[0.06, 0.25, 4]} />
        <meshStandardMaterial color="#FF8C00" roughness={0.5} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0.28, -0.05, 0.08]} rotation={[0, 0, 0.9]} castShadow>
        <coneGeometry args={[0.06, 0.25, 4]} />
        <meshStandardMaterial color="#FF8C00" roughness={0.5} transparent opacity={0.85} />
      </mesh>

      {/* Tail */}
      <group ref={tailRef} position={[0, 0, -0.28]}>
        <mesh position={[0, 0.1, -0.12]} rotation={[0.5, 0, 0]} castShadow>
          <coneGeometry args={[0.1, 0.3, 4]} />
          <meshStandardMaterial color="#FF8C00" roughness={0.4} transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, -0.1, -0.12]} rotation={[-0.5, 0, 0]} castShadow>
          <coneGeometry args={[0.1, 0.3, 4]} />
          <meshStandardMaterial color="#FF8C00" roughness={0.4} transparent opacity={0.9} />
        </mesh>
      </group>
    </group>
  )
}
