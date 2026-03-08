'use client'

import { useRef, useCallback, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Lush leafy plant in bottom-right area
// Sways naturally, draggable with elastic rebound

const STEM_SEGMENTS = 8
const LEAF_COUNT = 12

export default function Plant() {
  const groupRef = useRef<THREE.Group>(null!)
  const timeRef = useRef(0)
  const baseSwayRef = useRef(0)
  const swayVelocityRef = useRef(0)
  const dragOffsetRef = useRef(0)
  const isDraggingRef = useRef(false)
  const lastDragXRef = useRef(0)
  const springRef = useRef({ pos: 0, vel: 0 })

  const { camera, gl } = useThree()

  useFrame((_, delta) => {
    timeRef.current += delta

    // Natural sway from water
    const naturalSway = Math.sin(timeRef.current * 1.2) * 0.08
      + Math.sin(timeRef.current * 0.7 + 1.2) * 0.04
      + Math.sin(timeRef.current * 2.1) * 0.02

    // Spring physics for drag rebound
    if (!isDraggingRef.current) {
      const spring = springRef.current
      const target = 0
      const stiffness = 8
      const damping = 3
      spring.vel += (target - spring.pos) * stiffness * delta
      spring.vel *= Math.pow(0.1, damping * delta)
      spring.pos += spring.vel * delta

      baseSwayRef.current = naturalSway + spring.pos
    } else {
      baseSwayRef.current = dragOffsetRef.current
      springRef.current.pos = dragOffsetRef.current
      springRef.current.vel = 0
    }

    if (groupRef.current) {
      // Apply sway to whole plant group rotation
      groupRef.current.rotation.z = baseSwayRef.current * 0.6
    }
  })

  const handlePointerDown = useCallback((e: any) => {
    e.stopPropagation()
    isDraggingRef.current = true
    lastDragXRef.current = e.point?.x ?? 0
    gl.domElement.style.cursor = 'grabbing'
  }, [gl])

  const handlePointerMove = useCallback((e: any) => {
    if (!isDraggingRef.current) return
    const dx = (e.point?.x ?? lastDragXRef.current) - lastDragXRef.current
    dragOffsetRef.current = THREE.MathUtils.clamp(
      dragOffsetRef.current + dx * 0.5,
      -1.2,
      1.2
    )
    lastDragXRef.current = e.point?.x ?? lastDragXRef.current
  }, [])

  const handlePointerUp = useCallback((e: any) => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    // Give elastic launch velocity in opposite direction
    springRef.current.vel = -dragOffsetRef.current * 4
    gl.domElement.style.cursor = 'default'
  }, [gl])

  return (
    <group
      position={[3.5, -3.1, 0.6]}
      ref={groupRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Root/bulb in pebbles */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.18, 10, 8]} />
        <meshStandardMaterial color="#4a5a2a" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Stem segments */}
      <StemAndLeaves />
    </group>
  )
}

function StemAndLeaves() {
  const timeRef = useRef(0)
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((_, delta) => {
    timeRef.current += delta
    if (groupRef.current) {
      // Additional leaf sway
      const children = groupRef.current.children
      children.forEach((child, i) => {
        if (child.name.startsWith('leaf')) {
          const phase = i * 0.5
          child.rotation.z += (Math.sin(timeRef.current * 1.5 + phase) * 0.02 - child.rotation.z) * 0.1
          child.rotation.x += (Math.sin(timeRef.current * 1.1 + phase + 1) * 0.015 - child.rotation.x) * 0.1
        }
      })
    }
  })

  const leaves = [
    { x: 0.15, y: 0.5, z: 0.05, rx: -0.2, ry: 0.3, rz: 0.4, s: 1.0 },
    { x: -0.18, y: 0.75, z: 0.02, rx: 0.3, ry: -0.4, rz: -0.3, s: 1.1 },
    { x: 0.1, y: 1.0, z: 0.08, rx: -0.1, ry: 0.5, rz: 0.6, s: 0.9 },
    { x: -0.12, y: 1.25, z: -0.05, rx: 0.2, ry: -0.3, rz: -0.5, s: 1.2 },
    { x: 0.2, y: 1.45, z: 0.1, rx: -0.3, ry: 0.4, rz: 0.35, s: 1.0 },
    { x: -0.15, y: 1.6, z: 0.0, rx: 0.25, ry: -0.5, rz: -0.4, s: 0.95 },
    { x: 0.05, y: 1.85, z: 0.05, rx: -0.15, ry: 0.2, rz: 0.5, s: 1.15 },
    { x: -0.2, y: 1.7, z: -0.08, rx: 0.3, ry: -0.25, rz: -0.45, s: 0.85 },
    { x: 0.18, y: 1.2, z: -0.12, rx: -0.4, ry: 0.3, rz: 0.3, s: 1.0 },
    { x: -0.08, y: 0.9, z: 0.15, rx: 0.1, ry: -0.4, rz: -0.35, s: 0.9 },
    { x: 0.12, y: 1.65, z: 0.12, rx: -0.2, ry: 0.6, rz: 0.55, s: 1.05 },
    { x: -0.22, y: 1.4, z: 0.06, rx: 0.35, ry: -0.35, rz: -0.5, s: 1.1 },
  ]

  return (
    <group ref={groupRef}>
      {/* Main stem */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={`stem-${i}`} position={[0, 0.18 + i * 0.32, 0]}>
          <cylinderGeometry args={[0.025 - i * 0.003, 0.03 - i * 0.003, 0.35, 7]} />
          <meshStandardMaterial
            color={`hsl(${100 + i * 5}, 55%, ${28 + i * 2}%)`}
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
      ))}

      {/* Leaves */}
      {leaves.map((l, i) => (
        <group key={`leaf-${i}`} name={`leaf-${i}`} position={[l.x, l.y, l.z]}>
          <mesh
            rotation={[l.rx, l.ry, l.rz]}
            scale={[l.s, l.s, l.s]}
            castShadow
          >
            {/* Leaf shape - elongated ellipsoid */}
            <sphereGeometry args={[0.18, 8, 6]} />
            <meshStandardMaterial
              color={`hsl(${120 + i * 3}, ${60 + (i % 3) * 10}%, ${25 + (i % 4) * 5}%)`}
              roughness={0.6}
              metalness={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Leaf vein */}
          <mesh rotation={[l.rx, l.ry, l.rz]} scale={[l.s * 0.15, l.s * 0.9, l.s * 0.15]}>
            <cylinderGeometry args={[0.04, 0.04, 0.35, 4]} />
            <meshStandardMaterial
              color={`hsl(${115 + i * 3}, 45%, 20%)`}
              roughness={0.8}
            />
          </mesh>
        </group>
      ))}

      {/* Tip bud */}
      <mesh position={[0, 2.05, 0]} castShadow>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#2d6a2d" roughness={0.7} />
      </mesh>
    </group>
  )
}
