'use client'

import { useRef } from 'react'
import * as THREE from 'three'

// Tank dimensions: width=10, height=7, depth=4
// Tank walls (back, bottom, sides)
export default function TankEnvironment() {
  return (
    <group>
      {/* Back wall - slightly blue-green tinted */}
      <mesh position={[0, 0, -2.1]} receiveShadow>
        <planeGeometry args={[10, 7]} />
        <meshStandardMaterial
          color="#0c2d5f"
          roughness={0.7}
          metalness={0.1}
          emissive="#071828"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Bottom */}
      <mesh position={[0, -3.55, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 4]} />
        <meshStandardMaterial
          color="#112244"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Left wall */}
      <mesh position={[-5.05, 0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[4, 7]} />
        <meshStandardMaterial
          color="#0a2550"
          roughness={0.8}
          metalness={0.1}
          emissive="#040e20"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Right wall */}
      <mesh position={[5.05, 0, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[4, 7]} />
        <meshStandardMaterial
          color="#0a2550"
          roughness={0.8}
          metalness={0.1}
          emissive="#040e20"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Tank frame - metallic edges */}
      <TankFrame />
    </group>
  )
}

function TankFrame() {
  const frameColor = "#2a4060"
  const frameMetalness = 0.8
  const frameRoughness = 0.2

  return (
    <group>
      {/* Top frame bar */}
      <mesh position={[0, 3.6, 0]}>
        <boxGeometry args={[10.2, 0.12, 4.2]} />
        <meshStandardMaterial color={frameColor} metalness={frameMetalness} roughness={frameRoughness} />
      </mesh>
      {/* Bottom frame bar */}
      <mesh position={[0, -3.6, 0]}>
        <boxGeometry args={[10.2, 0.12, 4.2]} />
        <meshStandardMaterial color={frameColor} metalness={frameMetalness} roughness={frameRoughness} />
      </mesh>
      {/* Left frame bar */}
      <mesh position={[-5.1, 0, 0]}>
        <boxGeometry args={[0.12, 7.2, 4.2]} />
        <meshStandardMaterial color={frameColor} metalness={frameMetalness} roughness={frameRoughness} />
      </mesh>
      {/* Right frame bar */}
      <mesh position={[5.1, 0, 0]}>
        <boxGeometry args={[0.12, 7.2, 4.2]} />
        <meshStandardMaterial color={frameColor} metalness={frameMetalness} roughness={frameRoughness} />
      </mesh>
    </group>
  )
}
