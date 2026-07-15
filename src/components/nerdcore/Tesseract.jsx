import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CUBE_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]

function cubeCorners(size) {
  return [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  ].map(([x, y, z]) => new THREE.Vector3(x * size, y * size, z * size))
}

function useHypercubeGeometry() {
  return useMemo(() => {
    const outer = cubeCorners(1.35)
    const inner = cubeCorners(0.68)
    const vertices = [...outer, ...inner]

    const edges = [
      ...CUBE_EDGES,
      ...CUBE_EDGES.map(([a, b]) => [a + 8, b + 8]),
      ...outer.map((_, i) => [i, i + 8]),
    ]

    const positions = new Float32Array(edges.length * 2 * 3)
    const colors = new Float32Array(edges.length * 2 * 3)
    const cyan = new THREE.Color('#5eead4')
    const green = new THREE.Color('#34d399')

    edges.forEach(([a, b], i) => {
      const isConnector = a < 8 && b >= 8
      const isInner = a >= 8 && b >= 8
      const color = isConnector ? cyan.clone().lerp(green, 0.5) : isInner ? green : cyan
      const vA = vertices[a]
      const vB = vertices[b]
      const o = i * 6
      positions[o] = vA.x
      positions[o + 1] = vA.y
      positions[o + 2] = vA.z
      positions[o + 3] = vB.x
      positions[o + 4] = vB.y
      positions[o + 5] = vB.z
      colors[o] = color.r
      colors[o + 1] = color.g
      colors[o + 2] = color.b
      colors[o + 3] = color.r
      colors[o + 4] = color.g
      colors[o + 5] = color.b
    })

    return { positions, colors, vertices }
  }, [])
}

export default function Tesseract() {
  const { positions, colors, vertices } = useHypercubeGeometry()
  const groupRef = useRef(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.4
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.18) * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.85} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {vertices.slice(0, 8).map((v, i) => (
        <mesh key={`outer-${i}`} position={v}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color="#5eead4" emissive="#5eead4" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
      ))}
      {vertices.slice(8).map((v, i) => (
        <mesh key={`inner-${i}`} position={v}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}
