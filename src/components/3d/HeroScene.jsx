import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float, MeshDistortMaterial } from '@react-three/drei'

function PrimaryOrb() {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.09
    ref.current.rotation.y = state.clock.elapsedTime * 0.13
  })
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
      <mesh ref={ref} position={[2.8, 0.2, -1.5]}>
        <sphereGeometry args={[2.2, 64, 64]} />
        <MeshDistortMaterial
          color="#5b21b6"
          distort={0.38}
          speed={2.8}
          roughness={0.05}
          metalness={0.92}
          emissive="#3b0764"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  )
}

function SecondaryOrb() {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.x = -state.clock.elapsedTime * 0.07
    ref.current.rotation.z = state.clock.elapsedTime * 0.05
  })
  return (
    <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={[-1.2, -2.2, -3]}>
        <sphereGeometry args={[0.9, 48, 48]} />
        <MeshDistortMaterial
          color="#be185d"
          distort={0.55}
          speed={4}
          roughness={0}
          metalness={1}
          emissive="#9d174d"
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  )
}

function AccentOrbs() {
  const configs = [
    { pos: [-3.8, 2.8, -4], color: '#7c3aed', speed: 2.8, size: 0.22 },
    { pos: [5.2, -1.8, -5], color: '#0891b2', speed: 3.6, size: 0.18 },
    { pos: [-0.5, -3.5, -2.5], color: '#a78bfa', speed: 2.1, size: 0.28 },
    { pos: [4.2, 3.2, -6], color: '#ec4899', speed: 4.2, size: 0.15 },
    { pos: [-4.5, -0.8, -5], color: '#6d28d9', speed: 3.0, size: 0.2 },
  ]
  return (
    <>
      {configs.map((c, i) => (
        <Float key={i} speed={c.speed} rotationIntensity={2} floatIntensity={1.8}>
          <mesh position={c.pos}>
            <sphereGeometry args={[c.size, 24, 24]} />
            <MeshDistortMaterial
              color={c.color}
              distort={0.7}
              speed={5}
              roughness={0}
              metalness={1}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function OrbitalRing({ position, rotation, color, opacity, radius }) {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.z = rotation[2] + state.clock.elapsedTime * 0.04
    ref.current.rotation.y = rotation[1] + state.clock.elapsedTime * 0.02
  })
  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <torusGeometry args={[radius, 0.012, 16, 140]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <pointLight position={[10, 10, 5]} intensity={2.5} color="#8b5cf6" />
      <pointLight position={[-8, -6, -8]} intensity={1.2} color="#ec4899" />
      <pointLight position={[0, 12, 2]} intensity={0.6} color="#c4b5fd" />
      <Stars radius={90} depth={70} count={5000} factor={3.5} fade speed={0.4} />
      <PrimaryOrb />
      <SecondaryOrb />
      <AccentOrbs />
      <OrbitalRing
        position={[2.8, 0.2, -1.5]}
        rotation={[Math.PI / 3.5, 0, 0]}
        color="#8b5cf6"
        opacity={0.22}
        radius={3.6}
      />
      <OrbitalRing
        position={[2.8, 0.2, -1.5]}
        rotation={[Math.PI / 5, Math.PI / 4, 0.3]}
        color="#ec4899"
        opacity={0.12}
        radius={4.2}
      />
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 52 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
