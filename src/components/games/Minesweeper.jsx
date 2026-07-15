import { useMemo, useState } from 'react'
import { Bomb, Flag, Trophy } from 'lucide-react'

const ROWS = 9
const COLS = 9
const MINES = 10

const NUMBER_COLORS = {
  1: 'text-cyan',
  2: 'text-emerald',
  3: 'text-rose-400',
  4: 'text-violet',
  5: 'text-amber-400',
  6: 'text-sky-400',
  7: 'text-fog',
  8: 'text-mist',
}

function emptyBoard() {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({ mine: false, revealed: false, flagged: false, adjacent: 0 }))
  )
}

// Mines are placed only after the player's first click, excluding that cell
// and its neighbors, so the opening move can never be an instant loss.
function placeMines(safeRow, safeCol) {
  const board = emptyBoard()
  const isSafe = (r, c) => Math.abs(r - safeRow) <= 1 && Math.abs(c - safeCol) <= 1

  let placed = 0
  while (placed < MINES) {
    const r = Math.floor(Math.random() * ROWS)
    const c = Math.floor(Math.random() * COLS)
    if (board[r][c].mine || isSafe(r, c)) continue
    board[r][c].mine = true
    placed++
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c].mine) continue
      let count = 0
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue
          const nr = r + dr
          const nc = c + dc
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && board[nr][nc].mine) count++
        }
      }
      board[r][c].adjacent = count
    }
  }
  return board
}

// Recursive flood-fill: an empty (0-adjacent) cell opens up all of its
// neighbors, and any neighbor that is itself empty keeps the reveal going.
function revealFloodFill(board, r, c, visited) {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return
  const key = `${r},${c}`
  if (visited.has(key)) return
  visited.add(key)

  const cell = board[r][c]
  if (cell.flagged || cell.revealed) return
  cell.revealed = true
  if (cell.mine) return

  if (cell.adjacent === 0) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue
        revealFloodFill(board, r + dr, c + dc, visited)
      }
    }
  }
}

function cloneBoard(board) {
  return board.map((row) => row.map((cell) => ({ ...cell })))
}

export default function Minesweeper() {
  const [board, setBoard] = useState(emptyBoard)
  const [started, setStarted] = useState(false)
  const [status, setStatus] = useState('playing')

  const flagsUsed = useMemo(() => board.flat().filter((c) => c.flagged).length, [board])
  const totalSafe = ROWS * COLS - MINES

  const reset = () => {
    setBoard(emptyBoard())
    setStarted(false)
    setStatus('playing')
  }

  const handleReveal = (r, c) => {
    if (status !== 'playing') return
    const cell = board[r][c]
    if (cell.flagged || cell.revealed) return

    const working = started ? cloneBoard(board) : placeMines(r, c)
    if (!started) setStarted(true)

    const target = working[r][c]
    if (target.mine) {
      working.forEach((row) => row.forEach((cell) => { if (cell.mine) cell.revealed = true }))
      setBoard(working)
      setStatus('lost')
      return
    }

    revealFloodFill(working, r, c, new Set())
    setBoard(working)

    const safeRevealed = working.flat().filter((cell) => cell.revealed && !cell.mine).length
    if (safeRevealed === totalSafe) setStatus('won')
  }

  const handleFlag = (e, r, c) => {
    e.preventDefault()
    if (status !== 'playing') return
    const cell = board[r][c]
    if (cell.revealed) return
    setBoard((prev) => {
      const next = cloneBoard(prev)
      next[r][c].flagged = !next[r][c].flagged
      return next
    })
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-sm font-mono text-xs text-mist">
        <span className="flex items-center gap-1.5">
          <Flag size={12} className="text-rose-400" />
          {MINES - flagsUsed}
        </span>
        <span>
          {status === 'won' ? (
            <span className="text-emerald flex items-center gap-1">
              <Trophy size={12} /> vitória
            </span>
          ) : status === 'lost' ? (
            <span className="text-rose-400 flex items-center gap-1">
              <Bomb size={12} /> fim de jogo
            </span>
          ) : (
            'campo minado'
          )}
        </span>
      </div>

      <div className="relative w-full max-w-sm aspect-square">
        <div
          className="grid gap-[3px] w-full h-full"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
        >
          {board.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                onClick={() => handleReveal(r, c)}
                onContextMenu={(e) => handleFlag(e, r, c)}
                disabled={status !== 'playing' && !cell.revealed}
                className={`flex items-center justify-center rounded-[3px] font-mono text-[11px] font-bold transition-colors ${
                  cell.revealed
                    ? cell.mine
                      ? 'bg-rose-500/20 border border-rose-500/40'
                      : 'bg-panel-2 border border-line'
                    : 'bg-panel border border-line hover:border-cyan/40'
                }`}
              >
                {cell.revealed ? (
                  cell.mine ? (
                    <Bomb size={13} className="text-rose-400" />
                  ) : cell.adjacent > 0 ? (
                    <span className={NUMBER_COLORS[cell.adjacent]}>{cell.adjacent}</span>
                  ) : null
                ) : cell.flagged ? (
                  <Flag size={12} className="text-rose-400" />
                ) : null}
              </button>
            ))
          )}
        </div>

        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/85 backdrop-blur-sm rounded-lg text-center px-6">
            <p className={`font-mono text-sm ${status === 'won' ? 'text-emerald' : 'text-rose-400'}`}>
              {status === 'won' ? 'campo limpo!' : 'você pisou numa mina'}
            </p>
            <button
              onClick={reset}
              className="mt-1 px-4 py-2 rounded-md bg-cyan text-ink font-mono text-xs font-semibold hover:bg-emerald transition-colors"
            >
              jogar novamente
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-mist font-mono text-center">
        clique para revelar · botão direito para marcar bandeira
      </p>
    </div>
  )
}
