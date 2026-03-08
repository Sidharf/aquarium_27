'use client'

import { useRef, useState, useCallback, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Dark blue fish with yellow fins and tail
// Swims slowly in random directions in the center region
// Click: eyes widen + body wriggles for 3 seconds

export default function BlueFish() {
  const groupRef = useRef<THREE.Group>(null!)
  const bodyRef = useRef<THREE.Mesh>(null!)
  const leftEyeRef = useRef<THREE.Mesh>(null!)
  const rightEyeRef = useRef<THREE.Mesh>(null!)
  const tailRef = useRef<THREE.Group>(null!)
  const [clicked, setClicked] = useState(false)

  const timeRef = useRef(0)
  const clickTimeRef = useRef(0)
  const dirRef = useRef(new THREE.Vector3(1, 0.1, 0))
  const posRef = useRef(new THREE.Vector3(0, 0.5, 0))
  const dirChangeTimeRef = useRef(0)
  const speedRef = useRef(0.4)

  const changeDirection = useCallback(() => {
    const angle = Math.random() * Math.PI * 2
    const vAngle = (Math.random() - 0.5) * 0.5
    dirRef.current.set(
      Math.cos(angle) * Math.cos(vAngle),
      Math.sin(vAngle),
      Math.sin(angle) * Math.cos(vAngle) * 0.3
    ).normalize()
    dirChangeTimeRef.current = 3 + Math.random() * 5
  }, [])

  useFrame((_, delta) => {
    timeRef.current += delta
    dirChangeTimeRef.current -= delta

    if (dirChangeTimeRef.current <= 0) changeDirection()

    const isClicked = clicked && (timeRef.current - clickTimeRef.current < 3)

    // Movement
    const speed = isClicked ? 0.05 : speedRef.current
    posRef.current.addScaledVector(dirRef.current, speed * delta)

    // Keep in tank bounds (center region)
    const bounds = { x: 3.5, y: 2.5, z: 1.5 }
    if (Math.abs(posRef.current.x) > bounds.x) {
      dirRef.current.x *= -1
      posRef.current.x = Math.sign(posRef.current.x) * bounds.x
    }
    if (Math.abs(posRef.current.y) > bounds.y) {
      dirRef.current.y *= -1
      posRef.current.y = Math.sign(posRef.current.y) * bounds.y
    }
    if (Math.abs(posRef.current.z) > bounds.z) {
      dirRef.current.z *= -1
      posRef.current.z = Math.sign(posRef.current.z) * bounds.z
    }

    if (groupRef.current) {
      groupRef.current.position.copy(posRef.current)

      // Orient fish toward direction
      const angle = Math.atan2(dirRef.current.x, dirRef.current.z)
      groupRef.current.rotation.y = angle

      // Tilt slightly in direction of vertical movement
      groupRef.current.rotation.z = -dirRef.current.y * 0.3
    }

    // Tail wag
    if (tailRef.current) {
      const wagSpeed = isClicked ? 15 : 3
      const wagAmt = isClicked ? 0.6 : 0.25
      tailRef.current.rotation.y = Math.sin(timeRef.current * wagSpeed) * wagAmt
    }

    // Body wriggle when clicked
    if (bodyRef.current && isClicked) {
      const wriggle = Math.sin(timeRef.current * 20) * 0.08
      bodyRef.current.rotation.z = wriggle
    } else if (bodyRef.current) {
      bodyRef.current.rotation.z *= 0.9
    }

    // Eyes widen on click
    const eyeScale = isClicked ? 1.8 : 1.0
    const targetScale = eyeScale
    if (leftEyeRef.current) {
      leftEyeRef.current.scale.setScalar(
        THREE.MathUtils.lerp(leftEyeRef.current.scale.x, targetScale, 0.1)
      )
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rightEyeRef.current.scale.x, targetScale, 0.1)
      )
    }
  })

  const handleClick = useCallback((e: THREE.Event) => {
    (e as any).stopPropagation?.()
    setClicked(true)
    clickTimeRef.current = timeRef.current
    setTimeout(() => setClicked(false), 3100)
  }, [])

  return (
    <group ref={groupRef} onClick={handleClick}>
      {/* Body */}
      <mesh ref={bodyRef} castShadow>
        <sphereGeometry args={[0.38, 16, 12]} />
        <meshStandardMaterial
          color="#1a4dc4"
          roughness={0.2}
          metalness={0.5}
          emissive="#0a2070"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Body scale sheen */}
      <mesh castShadow scale={[1.02, 0.98, 1.01]}>
        <sphereGeometry args={[0.38, 16, 12]} />
        <meshPhysicalMaterial
          color="#3a5dcc"
          roughness={0.05}
          metalness={0.7}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Head (front) */}
      <mesh position={[0, 0, 0.32]} castShadow>
        <sphereGeometry args={[0.28, 12, 10]} />
        <meshStandardMaterial color="#1a4dc4" roughness={0.2} metalness={0.5} emissive="#0a1a60" emissiveIntensity={0.3} />
      </mesh>

      {/* Mouth */}
      <mesh position={[0, -0.08, 0.57]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#0d1a4a" roughness={0.5} />
      </mesh>

      {/* Left eye */}
      <group position={[-0.16, 0.1, 0.45]}>
        <mesh ref={leftEyeRef} castShadow>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial color="white" roughness={0.1} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color="#111" roughness={0.1} />
        </mesh>
        {/* Pupil glint */}
        <mesh position={[0.02, 0.02, 0.13]}>
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Right eye */}
      <group position={[0.16, 0.1, 0.45]}>
        <mesh ref={rightEyeRef} castShadow>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial color="white" roughness={0.1} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color="#111" roughness={0.1} />
        </mesh>
        <mesh position={[0.02, 0.02, 0.13]}>
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Dorsal fin (top) - yellow */}
      <mesh position={[0, 0.42, -0.05]} rotation={[0.2, 0, 0]} castShadow>
        <coneGeometry args={[0.15, 0.4, 4]} />
        <meshStandardMaterial
          color="#FFD700"
          roughness={0.4}
          metalness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Left pectoral fin - yellow */}
      <mesh position={[-0.38, 0, 0.1]} rotation={[0, 0, -0.8]} castShadow>
        <coneGeometry args={[0.08, 0.35, 4]} />
        <meshStandardMaterial
          color="#FFD700"
          roughness={0.4}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Right pectoral fin - yellow */}
      <mesh position={[0.38, 0, 0.1]} rotation={[0, 0, 0.8]} castShadow>
        <coneGeometry args={[0.08, 0.35, 4]} />
        <meshStandardMaterial
          color="#FFD700"
          roughness={0.4}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Ventral fin - yellow */}
      <mesh position={[0, -0.4, 0.05]} rotation={[-0.3, 0, 0]} castShadow>
        <coneGeometry args={[0.08, 0.25, 4]} />
        <meshStandardMaterial
          color="#FFD700"
          roughness={0.4}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Tail */}
      <group ref={tailRef} position={[0, 0, -0.38]}>
        {/* Tail base */}
        <mesh>
          <cylinderGeometry args={[0.04, 0.04, 0.2, 8]} />
          <meshStandardMaterial color="#1a2d7a" roughness={0.3} metalness={0.4} />
        </mesh>

        {/* Upper tail lobe - yellow */}
        <mesh position={[0, 0.12, -0.18]} rotation={[0.6, 0, 0]} castShadow>
          <coneGeometry args={[0.12, 0.42, 4]} />
          <meshStandardMaterial
            color="#FFD700"
            roughness={0.3}
            metalness={0.2}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Lower tail lobe - yellow */}
        <mesh position={[0, -0.12, -0.18]} rotation={[-0.6, 0, 0]} castShadow>
          <coneGeometry args={[0.12, 0.42, 4]} />
          <meshStandardMaterial
            color="#FFD700"
            roughness={0.3}
            metalness={0.2}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>
    </group>
  )
}
