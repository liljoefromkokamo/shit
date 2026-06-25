'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Text } from '@react-three/drei'
import { useRef, useMemo, useState } from 'react'
import * as THREE from 'three'

interface CelestialBodyProps {
  position: [number, number, number]
  color: string
  size: number
  name: string
  speed?: number
}

const CelestialBody = ({
  position,
  color,
  size,
  name,
  speed = 0.002,
}: CelestialBodyProps) => {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += speed
    }
  })

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.4}
        />
      </mesh>
      <Text
        position={[0, size + 0.8, 0]}
        fontSize={0.35}
        color="#D4AF37"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-var.woff"
      >
        {name}
      </Text>
    </group>
  )
}

const OrbitalRing = ({ radius, color = '#D4AF37' }) => {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius, radius + 0.05, 128]} />
      <meshBasicMaterial
        color={color}
        opacity={0.3}
        transparent
        wireframe={false}
      />
    </mesh>
  )
}

const OrbitalBody = ({
  radius,
  speed,
  size,
  color,
  name,
  offset = 0,
}: {
  radius: number
  speed: number
  size: number
  color: string
  name: string
  offset?: number
}) => {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += speed
    }
  })

  return (
    <group ref={groupRef} position={[offset, 0, 0]}>
      <CelestialBody
        position={[radius, 0, 0]}
        color={color}
        size={size}
        name={name}
      />
    </group>
  )
}

export default function JosephusCosmos() {
  const [isLoading, setIsLoading] = useState(true)

  const canvasRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={canvasRef}
      className="relative h-[70vh] md:h-[80vh] w-full rounded-3xl overflow-hidden border border-solargold/30 backdrop-blur-md bg-gradient-to-b from-nebula/20 to-obsidian/40 shadow-2xl shadow-solargold/10"
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-obsidian/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-solargold/30 border-t-solargold rounded-full animate-spin" />
            <p className="text-solargold text-sm font-light tracking-widest">Aligning the cosmos...</p>
          </div>
        </div>
      )}

      <Canvas
        camera={{ position: [0, 5, 20], fov: 50 }}
        onCreated={() => setIsLoading(false)}
        shadows
        dpr={[1, 2]}
      >
        <fog attach="fog" args={['#050505', 10, 100]} />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight
          position={[15, 10, 15]}
          intensity={2}
          color="#FFD700"
          castShadow
        />
        <pointLight
          position={[-10, -5, 10]}
          intensity={0.5}
          color="#D4AF37"
        />

        {/* Stars */}
        <Stars radius={200} depth={100} count={8000} factor={6} fade speed={1.5} />

        {/* Central Sun - Josēphus */}
        <CelestialBody
          position={[0, 0, 0]}
          color="#FDB813"
          size={2}
          name="Josēphus"
          speed={0.001}
        />

        {/* Orbital Rings */}
        <OrbitalRing radius={6} />
        <OrbitalRing radius={10} />
        <OrbitalRing radius={14} />

        {/* Planets in Orbit */}
        <OrbitalBody
          radius={6}
          speed={0.008}
          size={0.8}
          color="#E74C3C"
          name="Mars"
        />
        <OrbitalBody
          radius={10}
          speed={0.004}
          size={1.2}
          color="#3498DB"
          name="Jupiter"
          offset={Math.PI}
        />
        <OrbitalBody
          radius={14}
          speed={0.002}
          size={0.9}
          color="#9B59B6"
          name="Saturn"
          offset={Math.PI / 2}
        />

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          autoRotate
          autoRotateSpeed={2}
          maxDistance={50}
          minDistance={10}
        />
      </Canvas>
    </div>
  )
}
