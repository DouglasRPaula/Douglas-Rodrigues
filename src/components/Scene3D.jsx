import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stats } from '@react-three/drei'
import * as THREE from 'three'
import pointer from '../three/pointerStore.js'
import useDevMode from '../hooks/useDevMode.jsx'

const COSMIC_COLORS = ['#38bdf8', '#818cf8', '#a78bfa']
const HIGHLIGHT = new THREE.Color('#e0f2ff')

const COUNT = 110
const BOUNDS = { x: 9, y: 5.5, z: 4 }
const CONNECT_DIST = 2.4
const MAX_LINES = 320
const INTERACT_RADIUS = 2.2

function makeParticles() {
  const positions = new Float32Array(COUNT * 3)
  const baseColors = new Float32Array(COUNT * 3)
  const velocities = []
  const palette = COSMIC_COLORS.map((c) => new THREE.Color(c))

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * BOUNDS.x * 2
    positions[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS.y * 2
    positions[i * 3 + 2] = (Math.random() - 0.5) * BOUNDS.z * 2

    velocities.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * 0.12,
        (Math.random() - 0.5) * 0.12,
        (Math.random() - 0.5) * 0.06
      )
    )

    const c = palette[Math.floor(Math.random() * palette.length)]
    baseColors[i * 3] = c.r
    baseColors[i * 3 + 1] = c.g
    baseColors[i * 3 + 2] = c.b
  }

  return { positions, velocities, baseColors }
}

function dotTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.4, 'rgba(255,255,255,0.55)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

function ParticleField() {
  const { positions, velocities, baseColors } = useMemo(makeParticles, [])
  const displayColors = useMemo(() => baseColors.slice(), [baseColors])
  const texture = useMemo(dotTexture, [])
  const linePositions = useMemo(() => new Float32Array(MAX_LINES * 2 * 3), [])
  const lineColors = useMemo(() => new Float32Array(MAX_LINES * 2 * 3), [])

  const pointsRef = useRef(null)
  const linesRef = useRef(null)
  const frame = useRef(0)

  const rayPoint = useRef(new THREE.Vector3())
  const mouseWorld = useRef(new THREE.Vector3())

  useFrame(({ camera }, rawDelta) => {
    frame.current++
    const delta = Math.min(rawDelta, 0.05)

    const posAttr = pointsRef.current.geometry.attributes.position
    const colAttr = pointsRef.current.geometry.attributes.color
    const arr = posAttr.array
    const colArr = colAttr.array

    // unproject cursor to a world-space point on the z=0 plane
    rayPoint.current.set(pointer.x, pointer.y, 0.5).unproject(camera)
    const dir = rayPoint.current.sub(camera.position).normalize()
    const t = -camera.position.z / dir.z
    mouseWorld.current.copy(camera.position).addScaledVector(dir, t)

    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3
      const vel = velocities[i]

      arr[ix] += vel.x * delta * 6
      arr[ix + 1] += vel.y * delta * 6
      arr[ix + 2] += vel.z * delta * 6

      if (arr[ix] > BOUNDS.x) arr[ix] = -BOUNDS.x
      else if (arr[ix] < -BOUNDS.x) arr[ix] = BOUNDS.x
      if (arr[ix + 1] > BOUNDS.y) arr[ix + 1] = -BOUNDS.y
      else if (arr[ix + 1] < -BOUNDS.y) arr[ix + 1] = BOUNDS.y
      if (arr[ix + 2] > BOUNDS.z) arr[ix + 2] = -BOUNDS.z
      else if (arr[ix + 2] < -BOUNDS.z) arr[ix + 2] = BOUNDS.z

      const dx = arr[ix] - mouseWorld.current.x
      const dy = arr[ix + 1] - mouseWorld.current.y
      const d2 = dx * dx + dy * dy

      if (d2 < INTERACT_RADIUS * INTERACT_RADIUS) {
        const d = Math.sqrt(d2) || 0.001
        const proximity = 1 - d / INTERACT_RADIUS
        vel.x += (dx / d) * proximity * 0.02
        vel.y += (dy / d) * proximity * 0.02
        colArr[ix] = THREE.MathUtils.lerp(colArr[ix], HIGHLIGHT.r, proximity * 0.5)
        colArr[ix + 1] = THREE.MathUtils.lerp(colArr[ix + 1], HIGHLIGHT.g, proximity * 0.5)
        colArr[ix + 2] = THREE.MathUtils.lerp(colArr[ix + 2], HIGHLIGHT.b, proximity * 0.5)
      } else {
        colArr[ix] = THREE.MathUtils.lerp(colArr[ix], baseColors[ix], 0.05)
        colArr[ix + 1] = THREE.MathUtils.lerp(colArr[ix + 1], baseColors[ix + 1], 0.05)
        colArr[ix + 2] = THREE.MathUtils.lerp(colArr[ix + 2], baseColors[ix + 2], 0.05)
      }

      vel.multiplyScalar(0.985)
    }
    posAttr.needsUpdate = true
    colAttr.needsUpdate = true

    if (frame.current % 2 === 0) {
      const lpos = linesRef.current.geometry.attributes.position.array
      const lcol = linesRef.current.geometry.attributes.color.array
      let lineIdx = 0
      const connectDist2 = CONNECT_DIST * CONNECT_DIST

      outer: for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          if (lineIdx >= MAX_LINES) break outer
          const ix = i * 3
          const jx = j * 3
          const dx = arr[ix] - arr[jx]
          const dy = arr[ix + 1] - arr[jx + 1]
          const dz = arr[ix + 2] - arr[jx + 2]
          const d2 = dx * dx + dy * dy + dz * dz
          if (d2 < connectDist2) {
            const alpha = 1 - Math.sqrt(d2) / CONNECT_DIST
            const li = lineIdx * 6
            lpos[li] = arr[ix]
            lpos[li + 1] = arr[ix + 1]
            lpos[li + 2] = arr[ix + 2]
            lpos[li + 3] = arr[jx]
            lpos[li + 4] = arr[jx + 1]
            lpos[li + 5] = arr[jx + 2]
            lcol[li] = colArr[ix] * alpha
            lcol[li + 1] = colArr[ix + 1] * alpha
            lcol[li + 2] = colArr[ix + 2] * alpha
            lcol[li + 3] = colArr[jx] * alpha
            lcol[li + 4] = colArr[jx + 1] * alpha
            lcol[li + 5] = colArr[jx + 2] * alpha
            lineIdx++
          }
        }
      }

      linesRef.current.geometry.setDrawRange(0, lineIdx * 2)
      linesRef.current.geometry.attributes.position.needsUpdate = true
      linesRef.current.geometry.attributes.color.needsUpdate = true
    }
  })

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[displayColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          map={texture}
          vertexColors
          transparent
          alphaTest={0.01}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </>
  )
}

function CameraRig() {
  useFrame(({ camera }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.9, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.55, 0.04)
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Scene3D() {
  const { devMode } = useDevMode()

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={['#05040a', 8, 20]} />
        <CameraRig />
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
        {devMode && <Stats />}
      </Canvas>
    </div>
  )
}
