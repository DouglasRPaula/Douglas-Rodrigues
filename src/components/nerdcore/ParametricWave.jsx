import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SIZE = 2.6
const SEGMENTS = 28

function useWaveGeometry() {
  return useMemo(() => {
    const geometry = new THREE.PlaneGeometry(SIZE, SIZE, SEGMENTS, SEGMENTS)
    const base = Float32Array.from(geometry.attributes.position.array)
    return { geometry, base }
  }, [])
}

export default function ParametricWave() {
  const { geometry, base } = useWaveGeometry()
  const groupRef = useRef(null)
  const frame = useRef(0)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const posAttr = geometry.attributes.position
    const arr = posAttr.array

    for (let i = 0; i < arr.length; i += 3) {
      const x = base[i]
      const y = base[i + 1]
      const saddle = (x * x - y * y) * 0.22
      const ripple = Math.sin(x * 1.6 + t * 0.9) * Math.cos(y * 1.6 + t * 0.7) * 0.18
      arr[i + 2] = saddle + ripple
    }
    posAttr.needsUpdate = true

    // recomputing normals is the costliest part of this loop; every other
    // frame is visually indistinguishable but halves that cost
    frame.current++
    if (frame.current % 2 === 0) geometry.computeVertexNormals()

    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0018
    }
  })

  return (
    <group ref={groupRef} rotation={[-0.55, 0, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#818cf8"
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          roughness={0.4}
        />
      </mesh>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#818cf8"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.75}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}
