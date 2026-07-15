import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Trophy } from 'lucide-react'

const GRID = 18
const INITIAL_SNAKE = [
  { x: 8, y: 9 },
  { x: 7, y: 9 },
  { x: 6, y: 9 },
]
const INITIAL_DIR = { x: 1, y: 0 }
const BASE_SPEED = 150

function randomCell(snake) {
  let cell
  do {
    cell = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) }
  } while (snake.some((s) => s.x === cell.x && s.y === cell.y))
  return cell
}

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE)
  const [food, setFood] = useState(() => randomCell(INITIAL_SNAKE))
  const [status, setStatus] = useState('idle') // idle | playing | paused | over
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => {
    if (typeof window === 'undefined') return 0
    return Number(window.localStorage.getItem('snake-best') || 0)
  })

  const dirRef = useRef(INITIAL_DIR)
  const queuedDir = useRef(INITIAL_DIR)
  const boardRef = useRef(null)

  const reset = useCallback(() => {
    setSnake(INITIAL_SNAKE)
    setFood(randomCell(INITIAL_SNAKE))
    dirRef.current = INITIAL_DIR
    queuedDir.current = INITIAL_DIR
    setScore(0)
    setStatus('playing')
    boardRef.current?.focus()
  }, [])

  const setDirection = useCallback((next) => {
    const current = dirRef.current
    if (current.x === -next.x && current.y === -next.y) return
    if (current.x === next.x && current.y === next.y) return
    queuedDir.current = next
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      }
      if (map[e.key]) {
        e.preventDefault()
        if (status === 'idle' || status === 'over') reset()
        setDirection(map[e.key])
      } else if (e.key === ' ') {
        e.preventDefault()
        setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, reset, setDirection])

  useEffect(() => {
    if (status !== 'playing') return undefined
    const speed = Math.max(70, BASE_SPEED - score * 4)
    const interval = setInterval(() => {
      dirRef.current = queuedDir.current
      setSnake((prev) => {
        const head = {
          x: prev[0].x + dirRef.current.x,
          y: prev[0].y + dirRef.current.y,
        }

        const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID
        const hitSelf = prev.some((seg) => seg.x === head.x && seg.y === head.y)
        if (hitWall || hitSelf) {
          setStatus('over')
          setBest((b) => {
            const nb = Math.max(b, score)
            window.localStorage.setItem('snake-best', String(nb))
            return nb
          })
          return prev
        }

        const ateFood = head.x === food.x && head.y === food.y
        const nextSnake = [head, ...prev]
        if (ateFood) {
          setScore((s) => s + 1)
          setFood(randomCell(nextSnake))
        } else {
          nextSnake.pop()
        }
        return nextSnake
      })
    }, speed)
    return () => clearInterval(interval)
  }, [status, food, score])

  const snakeSet = new Set(snake.map((s) => `${s.x},${s.y}`))

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-sm font-mono text-xs text-mist">
        <span>
          SCORE <span className="text-cyan">{String(score).padStart(3, '0')}</span>
        </span>
        <span className="flex items-center gap-1">
          <Trophy size={12} className="text-violet" />
          {String(best).padStart(3, '0')}
        </span>
      </div>

      <div
        ref={boardRef}
        role="application"
        aria-label="Jogo da cobrinha"
        tabIndex={0}
        onKeyDown={() => {}}
        className="relative grid aspect-square w-full max-w-sm rounded-lg border border-line bg-ink overflow-hidden outline-none focus:ring-1 focus:ring-cyan/50"
        style={{ gridTemplateColumns: `repeat(${GRID}, 1fr)`, gridTemplateRows: `repeat(${GRID}, 1fr)` }}
      >
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID
          const y = Math.floor(idx / GRID)
          const isHead = snake[0].x === x && snake[0].y === y
          const isBody = !isHead && snakeSet.has(`${x},${y}`)
          const isFood = food.x === x && food.y === y
          return (
            <div key={idx} className="relative">
              {isHead && <div className="absolute inset-[1px] rounded-[2px] bg-cyan" />}
              {isBody && <div className="absolute inset-[1px] rounded-[2px] bg-emerald/70" />}
              {isFood && <div className="absolute inset-[3px] rounded-full bg-violet animate-pulse" />}
            </div>
          )
        })}

        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/85 backdrop-blur-sm text-center px-6">
            {status === 'over' ? (
              <>
                <p className="font-mono text-sm text-violet">game over</p>
                <p className="text-fog font-semibold">Pontuação: {score}</p>
              </>
            ) : status === 'paused' ? (
              <p className="font-mono text-sm text-fog">pausado</p>
            ) : (
              <p className="font-mono text-sm text-fog">use as setas para jogar</p>
            )}
            <button
              onClick={reset}
              className="mt-1 px-4 py-2 rounded-md bg-cyan text-ink font-mono text-xs font-semibold hover:bg-emerald transition-colors"
            >
              {status === 'over' ? 'jogar novamente' : 'iniciar'}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 md:hidden select-none">
        <span />
        <TouchBtn onPress={() => setDirection({ x: 0, y: -1 })} icon={ArrowUp} />
        <span />
        <TouchBtn onPress={() => setDirection({ x: -1, y: 0 })} icon={ArrowLeft} />
        <TouchBtn onPress={() => setDirection({ x: 0, y: 1 })} icon={ArrowDown} />
        <TouchBtn onPress={() => setDirection({ x: 1, y: 0 })} icon={ArrowRight} />
      </div>
      <p className="hidden md:block text-xs text-mist font-mono">
        setas / WASD para mover · espaço para pausar
      </p>
    </div>
  )
}

function TouchBtn({ onPress, icon: Icon }) {
  return (
    <button
      onClick={onPress}
      className="w-11 h-11 flex items-center justify-center rounded-md border border-line text-fog active:bg-panel-2 active:text-cyan"
    >
      <Icon size={18} />
    </button>
  )
}
