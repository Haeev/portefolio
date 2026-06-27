'use client'

import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { TRAJECTORY_PATH } from '@/lib/constants'

const HeroSceneInner = () => {
  const points = useRef<THREE.Vector3[]>([])

  if (points.current.length === 0) {
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(-4, -2, 0),
      new THREE.Vector3(-2, 1, 0),
      new THREE.Vector3(2, 2.5, 0),
      new THREE.Vector3(4, 1.5, 0)
    )
    points.current = curve.getPoints(50)
  }

  return (
    <>
      <ambientLight intensity={0.5} />
      {[1.2, 0.7, 0.35].map((radius, i) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.02, radius, 64]} />
          <meshBasicMaterial color="#AB19F5" transparent opacity={0.4 - i * 0.1} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <Line points={points.current} color="#F51934" lineWidth={1.5} />
    </>
  )
}

export const HeroScene = () => (
  <div className="pointer-events-none absolute inset-0 z-[1] opacity-60">
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ alpha: true }}>
      <HeroSceneInner />
    </Canvas>
  </div>
)

export const HeroSceneStatic = () => (
  <svg
    className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <path d={TRAJECTORY_PATH} fill="none" stroke="#F51934" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    <circle cx="893" cy="405" r="60" fill="none" stroke="#8A8B94" strokeWidth="1" opacity="0.7" />
    <circle cx="893" cy="405" r="33" fill="none" stroke="#8A8B94" strokeWidth="1" opacity="0.5" />
    <circle cx="893" cy="405" r="16" fill="none" stroke="#8A8B94" strokeWidth="1" opacity="0.4" />
  </svg>
)
