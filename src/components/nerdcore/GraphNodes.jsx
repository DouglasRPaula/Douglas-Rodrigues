import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const UP = new THREE.Vector3(0, 1, 0)

function buildTree() {
  const nodes = [{ id: 0, pos: [0, 0.15, 0], depth: 0 }]
  const edges = []
  const childCount = 3
  const level1Radius = 1.0

  for (let i = 0; i < childCount; i++) {
    const angle = (i / childCount) * Math.PI * 2
    const pos = [Math.cos(angle) * level1Radius, Math.sin(angle * 1.7) * 0.3, Math.sin(angle) * level1Radius]
    const id = nodes.length
    nodes.push({ id, pos, depth: 1, parent: 0 })
    edges.push([0, id])

    const grandCount = 2
    for (let j = 0; j < grandCount; j++) {
      const a2 = angle + (j - 0.5) * 0.7
      const r2 = level1Radius + 0.85
      const pos2 = [Math.cos(a2) * r2, pos[1] + (j === 0 ? 0.35 : -0.3), Math.sin(a2) * r2]
      const id2 = nodes.length
      nodes.push({ id: id2, pos: pos2, depth: 2, parent: id })
      edges.push([id, id2])
    }
  }

  return { nodes, edges }
}

function Edge({ a, b, seed }) {
  const ref = useRef(null)
  const { position, quaternion, length } = useMemo(() => {
    const start = new THREE.Vector3(...a)
    const end = new THREE.Vector3(...b)
    const mid = start.clone().add(end).multiplyScalar(0.5)
    const dir = end.clone().sub(start)
    const len = dir.length()
    const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize())
    return { position: mid, quaternion, length: len }
  }, [a, b])

  useFrame((state) => {
    if (!ref.current) return
    const pulse = 0.5 + Math.sin(state.clock.elapsedTime * 2.2 + seed) * 0.5
    ref.current.material.emissiveIntensity = 0.3 + pulse * 1.1
  })

  return (
    <mesh position={position} quaternion={quaternion} ref={ref}>
      <cylinderGeometry args={[0.014, 0.014, length, 6]} />
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#38bdf8"
        emissiveIntensity={0.6}
        transparent
        opacity={0.65}
        toneMapped={false}
      />
    </mesh>
  )
}

function Node({ pos, depth }) {
  const ref = useRef(null)
  const color = depth === 0 ? '#e0f2ff' : depth === 1 ? '#5eead4' : '#a78bfa'
  const size = depth === 0 ? 0.14 : depth === 1 ? 0.09 : 0.065

  useFrame((state) => {
    if (!ref.current) return
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.6 + pos[0] * 3) * 0.08
    ref.current.scale.setScalar(s)
  })

  return (
    <mesh position={pos} ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} toneMapped={false} />
    </mesh>
  )
}

export default function GraphNodes() {
  const { nodes, edges } = useMemo(buildTree, [])
  const groupRef = useRef(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.18
    }
  })

  return (
    <group ref={groupRef}>
      {edges.map(([a, b], i) => (
        <Edge key={i} a={nodes[a].pos} b={nodes[b].pos} seed={i * 1.4} />
      ))}
      {nodes.map((n) => (
        <Node key={n.id} pos={n.pos} depth={n.depth} />
      ))}
    </group>
  )
}
