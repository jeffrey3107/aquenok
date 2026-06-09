import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Line } from '@react-three/drei'
import * as THREE from 'three'

function latLngToVec3(lat, lng, r = 1) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  )
}

const CITY_COORDS = [
  [51.5, -0.1],    // London
  [40.7, -74.0],   // New York
  [25.2, 55.3],    // Dubai
  [1.35, 103.8],   // Singapore
  [35.7, 139.7],   // Tokyo
  [-33.9, 18.4],   // Cape Town
  [48.8, 2.35],    // Paris
  [-23.5, -46.6],  // São Paulo
  [55.75, 37.6],   // Moscow
  [28.6, 77.2],    // Delhi
  [31.2, 121.5],   // Shanghai
  [59.9, 10.75],   // Oslo
  [-37.8, 144.9],  // Melbourne
  [43.7, -79.4],   // Toronto
  [6.5, 3.4],      // Lagos
]

const CONNECTIONS = [
  [0, 1], [0, 6], [0, 2], [1, 7], [1, 13],
  [2, 3], [2, 9], [3, 4], [3, 10], [4, 11],
  [5, 2], [6, 8], [8, 10], [10, 3], [11, 4],
  [12, 3], [12, 4], [13, 7], [14, 5], [0, 14],
]

function Globe() {
  const groupRef = useRef()
  const nodes = useMemo(() => CITY_COORDS.map(([lat, lng]) => latLngToVec3(lat, lng)), [])

  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.07
  })

  const lines = useMemo(() => {
    return CONNECTIONS.map(([a, b]) => {
      const start = nodes[a].clone().multiplyScalar(1.01)
      const end = nodes[b].clone().multiplyScalar(1.01)
      const mid = start.clone().add(end).normalize().multiplyScalar(1.3)
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      return curve.getPoints(28).map(p => [p.x, p.y, p.z])
    })
  }, [nodes])

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.14, 48, 48]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.022} side={THREE.BackSide} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.99, 48, 48]} />
        <meshStandardMaterial color="#06031a" transparent opacity={0.9} roughness={1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.005, 36, 36]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.1} />
      </mesh>
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos.toArray()}>
          <sphereGeometry args={[0.016, 8, 8]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? '#ec4899' : i % 3 === 1 ? '#a78bfa' : '#06b6d4'}
          />
        </mesh>
      ))}
      {lines.map((pts, i) => (
        <Line
          key={i}
          points={pts}
          color="#8b5cf6"
          lineWidth={0.6}
          transparent
          opacity={0.22}
        />
      ))}
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={1.4} color="#8b5cf6" />
      <pointLight position={[-3, -2, -3]} intensity={0.7} color="#ec4899" />
      <pointLight position={[0, 4, -4]} intensity={0.5} color="#06b6d4" />
      <Stars radius={80} depth={60} count={2800} factor={2.5} saturation={0.4} fade />
      <Float speed={1.0} rotationIntensity={0.06} floatIntensity={0.25}>
        <Globe />
      </Float>
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 2.9], fov: 44 }}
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
