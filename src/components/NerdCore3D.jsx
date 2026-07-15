import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { a, useTransition } from '@react-spring/three'
import Tesseract from './nerdcore/Tesseract.jsx'
import GraphNodes from './nerdcore/GraphNodes.jsx'
import ParametricWave from './nerdcore/ParametricWave.jsx'

const SHAPES = [Tesseract, GraphNodes, ParametricWave]
const CYCLE_MS = 12000
const GLITCH_MS = 220

const ENTER_CONFIG = { tension: 170, friction: 11 }
const LEAVE_CONFIG = { tension: 320, friction: 26 }

function GlitchGroup({ glitchTick, children }) {
  const ref = useRef(null)
  const glitchUntil = useRef(0)
  const prevTick = useRef(glitchTick)

  useEffect(() => {
    if (glitchTick !== prevTick.current) {
      glitchUntil.current = performance.now() + GLITCH_MS
      prevTick.current = glitchTick
    }
  }, [glitchTick])

  useFrame(() => {
    const node = ref.current
    if (!node) return
    const remaining = glitchUntil.current - performance.now()
    if (remaining > 0) {
      const t = remaining / GLITCH_MS
      const jitter = Math.sin(performance.now() * 0.09) * 0.16 * t
      node.scale.setScalar(1 + jitter)
      node.position.x = (Math.random() - 0.5) * 0.06 * t
      node.position.y = (Math.random() - 0.5) * 0.06 * t
    } else if (node.scale.x !== 1) {
      node.scale.setScalar(1)
      node.position.set(0, 0, 0)
    }
  })

  return <group ref={ref}>{children}</group>
}

function Scene({ shapeIndex, glitchTick }) {
  const transitions = useTransition(shapeIndex, {
    keys: (item) => item,
    from: { scale: 0.01 },
    enter: { scale: 1 },
    leave: { scale: 0.01 },
    config: (_item, _index, phase) => (phase === 'leave' ? LEAVE_CONFIG : ENTER_CONFIG),
  })

  return transitions((style, item) => {
    const Shape = SHAPES[item]
    return (
      <a.group scale={style.scale}>
        <GlitchGroup glitchTick={glitchTick}>
          <Shape />
        </GlitchGroup>
      </a.group>
    )
  })
}

export default function NerdCore3D() {
  const [shapeIndex, setShapeIndex] = useState(0)
  const [glitchTick, setGlitchTick] = useState(0)
  const timerRef = useRef(null)
  const glitchTimeoutRef = useRef(null)

  const advance = useCallback(() => {
    setShapeIndex((i) => (i + 1) % SHAPES.length)
  }, [])

  const scheduleNext = useCallback(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      advance()
      scheduleNext()
    }, CYCLE_MS)
  }, [advance])

  useEffect(() => {
    scheduleNext()
    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(glitchTimeoutRef.current)
    }
  }, [scheduleNext])

  const handleDoubleClick = useCallback(() => {
    setGlitchTick((t) => t + 1)
    clearTimeout(glitchTimeoutRef.current)
    glitchTimeoutRef.current = setTimeout(() => {
      advance()
      scheduleNext()
    }, GLITCH_MS)
  }, [advance, scheduleNext])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
        onDoubleClick={handleDoubleClick}
        style={{ pointerEvents: 'auto' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 3, 5]} intensity={35} color="#5eead4" />
        <pointLight position={[-4, -3, -3]} intensity={22} color="#a78bfa" />
        <pointLight position={[0, -3, 4]} intensity={12} color="#38bdf8" />
        <Suspense fallback={null}>
          <Scene shapeIndex={shapeIndex} glitchTick={glitchTick} />
        </Suspense>
      </Canvas>
    </div>
  )
}
