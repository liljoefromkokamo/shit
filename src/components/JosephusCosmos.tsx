'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Text } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function CelestialBody({
  position,
  color,
  size,
  name,
}: {
  position: [number, number, number]
  color: string
  size: number
  name: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) meshRef.current.rotation.y += 0.002
  })

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </mesh>
      <Text
        position={[0, size + 0.6, 0]}
        fontSize={0.3}
        color="#D4AF37"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </group>
  )
}

export default function JosephusCosmos() {
  return (
    <div className="h-[80vh] w-full rounded-3xl overflow-hidden border border-solargold/20 backdrop-blur-md bg-nebula/10">
      <Canvas camera={{ position: [0, 0, 15] }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FFD700" />
        <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />

        {/* Josēphus: Cancer Sun Core */}
        <CelestialBody
          position={[0, 0, 0]}
          color="#F9D976"
          size={1.5}
          name="Josēphus"
        />

        {/* Elegant Gold Orbit Rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4, 4.05, 64]} />
          <meshBasicMaterial color="#D4AF37" opacity={0.4} transparent />
        </mesh>

        <OrbitControls enableZoom={true} enablePan={false} autoRotate />
      </Canvas>
    </div>
  )
}