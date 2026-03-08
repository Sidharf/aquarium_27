'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  filterOn: boolean
  onToggle: () => void
}

// Tank filter positioned top-left area of the tank
// The filter body hangs on the left inside wall
// The switch (top) sticks out above the waterline
export default function TankFilter({ filterOn, onToggle }: Props) {
  const bubblePosRef = useRef<Float32Array>(new Float32Array(30 * 3))
  const bubbleRef = useRef<THREE.Points>(null!)
  const timeRef = useRef(0)
  const filterLightRef = useRef<THREE.PointLight>(null!)

  // Initialize bubble positions near filter outlet
  const initBubbles = useRef(false)

  useFrame((_, delta) => {
    timeRef.current += delta

    if (!initBubbles.current) {
      for (let i = 0; i < 30; i++) {
        bubblePosRef.current[i * 3] = -3.8 + (Math.random() - 0.5) * 0.3
        bubblePosRef.current[i * 3 + 1] = -2.0 + Math.random() * 4.0
        bubblePosRef.current[i * 3 + 2] = 1.5 + Math.random() * 0.3
      }
      initBubbles.current = true
    }

    if (bubbleRef.current && filterOn) {
      const pos = bubbleRef.current.geometry.attributes.position
      for (let i = 0; i < 30; i++) {
        let y = bubblePosRef.current[i * 3 + 1] + delta * 0.8
        if (y > 3.0) {
          y = -2.0
          bubblePosRef.current[i * 3] = -3.8 + (Math.random() - 0.5) * 0.2
          bubblePosRef.current[i * 3 + 2] = 1.5 + Math.random() * 0.2
        }
        bubblePosRef.current[i * 3 + 1] = y
        pos.setXYZ(i,
          bubblePosRef.current[i * 3],
          y,
          bubblePosRef.current[i * 3 + 2]
        )
      }
      pos.needsUpdate = true
    }

    // Flicker filter light when on
    if (filterLightRef.current) {
      filterLightRef.current.intensity = filterOn
        ? 0.5 + Math.sin(timeRef.current * 5) * 0.05
        : 0
    }
  })

  return (
    <group position={[-4.2, 0, 1.5]}>
      {/* Filter body - cylindrical canister */}
      <mesh position={[0, -1.0, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.25, 3.5, 12]} />
        <meshStandardMaterial
          color="#2a4a6a"
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Filter intake tube */}
      <mesh position={[0.15, -1.5, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 2.5, 8]} />
        <meshStandardMaterial color="#1a3a5a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Filter intake strainer */}
      <mesh position={[0.15, -2.8, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.3, 12]} />
        <meshStandardMaterial color="#1a3a5a" roughness={0.3} metalness={0.6} wireframe={false} />
      </mesh>

      {/* Filter top cap */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.22, 0.2, 12]} />
        <meshStandardMaterial color="#3a5a7a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Output nozzle (sticks up above waterline) */}
      <mesh position={[-0.12, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 8]} />
        <meshStandardMaterial color="#2a4a6a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Nozzle elbow */}
      <mesh position={[-0.3, 2.3, 0]} castShadow>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#2a4a6a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Horizontal output pipe */}
      <mesh position={[-0.5, 2.3, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#2a4a6a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* SWITCH - clickable, sticks out above waterline at y=2.5 */}
      <group
        position={[0, 2.6, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onToggle()
        }}
      >
        {/* Switch housing */}
        <mesh castShadow>
          <boxGeometry args={[0.35, 0.22, 0.22]} />
          <meshStandardMaterial
            color="#3a5a7a"
            roughness={0.2}
            metalness={0.7}
          />
        </mesh>

        {/* Switch lever */}
        <mesh
          position={[0, filterOn ? 0.08 : -0.08, 0.12]}
          rotation={[filterOn ? -0.3 : 0.3, 0, 0]}
        >
          <boxGeometry args={[0.12, 0.18, 0.06]} />
          <meshStandardMaterial
            color={filterOn ? '#4CD3A1' : '#FF8A65'}
            roughness={0.2}
            metalness={0.5}
            emissive={filterOn ? '#4CD3A1' : '#FF4400'}
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Status indicator LED */}
        <mesh position={[0.15, 0, 0.12]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial
            color={filterOn ? '#4CD3A1' : '#555'}
            emissive={filterOn ? '#4CD3A1' : '#000'}
            emissiveIntensity={filterOn ? 1.5 : 0}
          />
        </mesh>

        {/* Hover cursor hint */}
        <Html position={[0, 0.4, 0]} center>
          <div style={{
            color: filterOn ? '#4CD3A1' : '#FF8A65',
            fontSize: '9px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            pointerEvents: 'none',
            textShadow: '0 0 4px rgba(0,0,0,0.8)',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}>
            {filterOn ? '● ON' : '○ OFF'}
          </div>
        </Html>
      </group>

      {/* Filter glow light */}
      <pointLight
        ref={filterLightRef}
        position={[0, -1, 0.3]}
        color="#3EC6B6"
        intensity={filterOn ? 0.5 : 0}
        distance={3}
      />

      {/* Filter bubbles output stream */}
      {filterOn && (
        <points ref={bubbleRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={30}
              array={bubblePosRef.current}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#aaeeff"
            size={0.035}
            transparent
            opacity={0.8}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      )}
    </group>
  )
}
