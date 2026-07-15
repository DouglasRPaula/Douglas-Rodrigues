import { useEffect, useMemo, useState } from 'react'
import { Cloud, Code2, Cpu, Database, GitBranch, Lock, Server, Terminal, Trophy } from 'lucide-react'

const ICONS = [
  { key: 'database', Icon: Database },
  { key: 'code', Icon: Code2 },
  { key: 'server', Icon: Server },
  { key: 'cloud', Icon: Cloud },
  { key: 'git', Icon: GitBranch },
  { key: 'terminal', Icon: Terminal },
  { key: 'cpu', Icon: Cpu },
  { key: 'lock', Icon: Lock },
]

const MISMATCH_DELAY = 800

function shuffledDeck() {
  const deck = [...ICONS, ...ICONS].map((entry, i) => ({ uid: `${entry.key}-${i}`, ...entry }))
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export default function MemoryGame() {
  const [deck, setDeck] = useState(shuffledDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState(() => new Set())
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)
  const [best, setBest] = useState(() => {
    if (typeof window === 'undefined') return null
    const stored = window.localStorage.getItem('memory-best')
    return stored ? Number(stored) : null
  })

  const won = matched.size === deck.length

  useEffect(() => {
    if (!won) return
    setBest((b) => {
      if (b !== null && b <= moves) return b
      window.localStorage.setItem('memory-best', String(moves))
      return moves
    })
  }, [won, moves])

  const reset = () => {
    setDeck(shuffledDeck())
    setFlipped([])
    setMatched(new Set())
    setMoves(0)
    setLocked(false)
  }

  const handleFlip = (index) => {
    if (locked) return
    if (flipped.includes(index)) return
    if (matched.has(deck[index].uid)) return
    if (flipped.length === 2) return

    const nextFlipped = [...flipped, index]
    setFlipped(nextFlipped)

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = nextFlipped
      if (deck[a].key === deck[b].key) {
        setMatched((prev) => new Set(prev).add(deck[a].uid).add(deck[b].uid))
        setFlipped([])
      } else {
        setLocked(true)
        setTimeout(() => {
          setFlipped([])
          setLocked(false)
        }, MISMATCH_DELAY)
      }
    }
  }

  const pairsFound = useMemo(() => matched.size / 2, [matched])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-sm font-mono text-xs text-mist">
        <span>
          JOGADAS <span className="text-cyan">{String(moves).padStart(2, '0')}</span>
        </span>
        <span>
          PARES <span className="text-emerald">{pairsFound}/8</span>
        </span>
        <span className="flex items-center gap-1">
          <Trophy size={12} className="text-violet" />
          {best === null ? '--' : String(best).padStart(2, '0')}
        </span>
      </div>

      <div className="relative w-full max-w-sm">
        <div className="grid grid-cols-4 gap-2.5">
          {deck.map((card, index) => {
            const isMatched = matched.has(card.uid)
            const isFlipped = isMatched || flipped.includes(index)
            const { Icon } = card

            return (
              <button
                key={card.uid}
                onClick={() => handleFlip(index)}
                disabled={isMatched}
                className={`aspect-square rounded-lg border flex items-center justify-center transition-all duration-200 ${
                  isMatched
                    ? 'border-emerald/50 bg-emerald/10'
                    : isFlipped
                      ? 'border-cyan/60 bg-panel-2'
                      : 'border-line bg-panel hover:border-cyan/30'
                }`}
              >
                {isFlipped ? (
                  <Icon
                    size={22}
                    className={isMatched ? 'text-emerald' : 'text-cyan'}
                    strokeWidth={1.75}
                  />
                ) : (
                  <span className="font-mono text-[10px] text-mist/30">DR</span>
                )}
              </button>
            )
          })}
        </div>

        {won && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/90 backdrop-blur-sm rounded-lg text-center px-6">
            <p className="font-mono text-sm text-emerald">memória completa</p>
            <p className="text-fog font-semibold">{moves} jogadas</p>
            <button
              onClick={reset}
              className="mt-1 px-4 py-2 rounded-md bg-cyan text-ink font-mono text-xs font-semibold hover:bg-emerald transition-colors"
            >
              jogar novamente
            </button>
          </div>
        )}
      </div>

      <button
        onClick={reset}
        className="text-xs text-mist hover:text-cyan font-mono transition-colors"
      >
        reiniciar tabuleiro
      </button>
    </div>
  )
}
