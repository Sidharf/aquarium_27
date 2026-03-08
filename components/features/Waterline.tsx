'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Water surface at top of tank (y=3.0)
// With bubble particles and shimmer

const BUBBLE_COUNT = 80

export default function Waterline() {
  const waterRef = useRef<THREE.Mesh>(null!)
  const bubblesRef = useRef<THREE.Points>(null!)
  const timeRef = useRef(0)

  // Water wave shader
  const waterMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color('#1a6b9a') },
        color2: { value: new THREE.Color('#3EC6B6') },
        shimmer: { value: new THREE.Color('#88ddff') },
      },
      vertexShader: `
        uniform float time;
        varying vec2 vUv;
        varying float vWave;
        
        void main() {
          vUv = uv;
          vec3 pos = position;
          
          // Multi-frequency waves
          float wave1 = sin(pos.x * 1.5 + time * 1.2) * 0.08;
          float wave2 = sin(pos.x * 2.8 + time * 0.9) * 0.05;
          float wave3 = cos(pos.z * 2.0 + time * 1.1) * 0.04;
          float wave4 = sin(pos.x * 4.0 + pos.z * 2.0 + time * 2.0) * 0.02;
          
          pos.y += wave1 + wave2 + wave3 + wave4;
          vWave = wave1 + wave2;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform vec3 shimmer;
        varying vec2 vUv;
        varying float vWave;
        
        void main() {
          vec3 baseColor = mix(color1, color2, vUv.x * 0.5 + vUv.y * 0.5);
          
          // Shimmer/caustics effect
          float shimmerVal = sin(vUv.x * 20.0 + time * 3.0) * sin(vUv.y * 15.0 + time * 2.5);
          shimmerVal = pow(max(0.0, shimmerVal), 3.0);
          
          // Foam at wave peaks
          float foam = smoothstep(0.05, 0.12, vWave + 0.05);
          
          vec3 finalColor = mix(baseColor, shimmer, shimmerVal * 0.6);
          finalColor = mix(finalColor, vec3(1.0), foam * 0.3);
          
          gl_FragColor = vec4(finalColor, 0.85);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  }, [])

  // Bubble geometry
  const bubblePositions = useMemo(() => {
    const positions = new Float32Array(BUBBLE_COUNT * 3)
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9
      positions[i * 3 + 1] = -3.5 + Math.random() * 6.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.5
    }
    return positions
  }, [])

  const bubbleVelocities = useMemo(() => {
    const v = new Float32Array(BUBBLE_COUNT)
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      v[i] = 0.3 + Math.random() * 0.7
    }
    return v
  }, [])

  const positionAttr = useMemo(() => {
    return new THREE.BufferAttribute(bubblePositions.slice(), 3)
  }, [bubblePositions])

  useFrame((_, delta) => {
    timeRef.current += delta

    // Animate water
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.ShaderMaterial
      mat.uniforms.time.value = timeRef.current
    }

    // Animate bubbles
    if (bubblesRef.current) {
      const positions = bubblesRef.current.geometry.attributes.position
      for (let i = 0; i < BUBBLE_COUNT; i++) {
        const speed = bubbleVelocities[i]
        let y = positions.getY(i) + speed * delta
        if (y > 3.1) {
          y = -3.5 + Math.random() * 0.5
          positions.setX(i, (Math.random() - 0.5) * 9)
        }
        positions.setY(i, y)
        // Slight horizontal drift
        const x = positions.getX(i) + Math.sin(timeRef.current * speed + i) * 0.002
        positions.setX(i, x)
      }
      positions.needsUpdate = true
    }
  })

  return (
    <group>
      {/* Water surface mesh */}
      <mesh
        ref={waterRef}
        position={[0, 3.0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={waterMaterial}
      >
        <planeGeometry args={[10, 4, 64, 32]} />
      </mesh>

      {/* Water volume - subtle blue fill */}
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[9.9, 6.6, 4.0]} />
        <meshPhysicalMaterial
          color="#0d3a6e"
          transparent
          opacity={0.25}
          roughness={0}
          metalness={0}
          depthWrite={false}
        />
      </mesh>

      {/* Bubbles */}
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={BUBBLE_COUNT}
            array={bubblePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#88ddff"
          size={0.04}
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}
