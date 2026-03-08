'use client'

import { useRef } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'

// Broken ship in bottom-left region
// "seabench" lettering on the side, hyper-realistic

export default function Shipwreck() {
  return (
    <group position={[-3.2, -2.8, 0.2]} rotation={[0, 0.15, -0.12]}>
      {/* Hull - main body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.5, 0.9]} />
        <meshStandardMaterial
          color="#4a3520"
          roughness={0.9}
          metalness={0.2}
        />
      </mesh>

      {/* Hull bottom curve */}
      <mesh position={[0, -0.35, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.38, 2.4, 10, 1, false, 0, Math.PI]} />
        <meshStandardMaterial
          color="#3a2510"
          roughness={0.95}
          metalness={0.1}
        />
      </mesh>

      {/* Hull planks detail */}
      {[-0.9, -0.3, 0.3, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 0.08, 0.46]} castShadow>
          <boxGeometry args={[0.55, 0.45, 0.02]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#5a4530' : '#4a3520'}
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>
      ))}

      {/* Front bow (broken) */}
      <mesh position={[1.3, 0.15, 0]} rotation={[0, 0, 0.3]} castShadow>
        <boxGeometry args={[0.5, 0.35, 0.85]} />
        <meshStandardMaterial
          color="#3a2510"
          roughness={0.95}
          metalness={0.1}
        />
      </mesh>

      {/* Broken bow shard */}
      <mesh position={[1.6, 0.4, 0.2]} rotation={[0.3, 0.2, 0.8]} castShadow>
        <boxGeometry args={[0.4, 0.08, 0.3]} />
        <meshStandardMaterial
          color="#4a3520"
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>

      {/* Stern (back) */}
      <mesh position={[-1.25, 0.2, 0]} rotation={[0, 0, -0.15]} castShadow>
        <boxGeometry args={[0.35, 0.55, 0.85]} />
        <meshStandardMaterial
          color="#4a3520"
          roughness={0.9}
          metalness={0.15}
        />
      </mesh>

      {/* Cabin/wheelhouse (partially broken) */}
      <mesh position={[0.3, 0.55, 0.1]} castShadow>
        <boxGeometry args={[0.8, 0.6, 0.65]} />
        <meshStandardMaterial
          color="#5a4530"
          roughness={0.85}
          metalness={0.2}
        />
      </mesh>

      {/* Cabin roof (broken/tilted) */}
      <mesh position={[0.3, 0.9, 0.1]} rotation={[0.1, 0, 0.3]} castShadow>
        <boxGeometry args={[0.85, 0.08, 0.7]} />
        <meshStandardMaterial
          color="#3a2510"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Porthole windows */}
      <mesh position={[0.55, 0.55, 0.33]}>
        <torusGeometry args={[0.1, 0.025, 8, 16]} />
        <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.55, 0.55, 0.33]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial
          color="#1a3a5a"
          roughness={0.1}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Broken mast */}
      <mesh position={[-0.1, 1.1, 0.05]} rotation={[0, 0, 0.8]} castShadow>
        <cylinderGeometry args={[0.04, 0.055, 1.2, 8]} />
        <meshStandardMaterial
          color="#4a3520"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Anchor chain suggestion */}
      {[0, 0.15, 0.3].map((t, i) => (
        <mesh key={`chain-${i}`} position={[-0.9 + t * 0.5, -0.55 + t * 0.05, 0.2]} castShadow>
          <torusGeometry args={[0.05, 0.015, 6, 8]} />
          <meshStandardMaterial color="#555" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}

      {/* SEABENCH lettering */}
      <Text
        position={[-0.1, 0.1, 0.47]}
        rotation={[0, 0, 0]}
        fontSize={0.18}
        color="#111111"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>

      {/* Algae/moss patches on hull */}
      {[
        { x: 0.2, y: -0.15, z: 0.45 },
        { x: -0.5, y: 0.05, z: 0.45 },
        { x: 0.8, y: -0.1, z: 0.45 },
        { x: -0.2, y: 0.2, z: 0.45 },
      ].map((pos, i) => (
        <mesh key={`algae-${i}`} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.08 + Math.random() * 0.06, 6, 6]} />
          <meshStandardMaterial
            color="#1a5a1a"
            roughness={0.95}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      {/* Barnacle clusters */}
      {[
        { x: -0.8, y: -0.22, z: 0.42 },
        { x: 0.6, y: -0.18, z: 0.42 },
        { x: 1.0, y: 0.08, z: 0.42 },
      ].map((pos, i) => (
        <mesh key={`barnacle-${i}`} position={[pos.x, pos.y, pos.z]}>
          <coneGeometry args={[0.04, 0.08, 6]} />
          <meshStandardMaterial color="#888070" roughness={0.9} metalness={0.1} />
        </mesh>
      ))}
    </group>
  )
}
