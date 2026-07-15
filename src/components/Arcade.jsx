import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gamepad2, Lock } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import SnakeGame from './SnakeGame.jsx'
import MemoryGame from './games/MemoryGame.jsx'
import Minesweeper from './games/Minesweeper.jsx'
import { arcadeGames } from '../data.js'
import useDevMode from '../hooks/useDevMode.jsx'
import { devOutline, devTagClass } from '../lib/devFrame.js'

export default function Arcade() {
  const [active, setActive] = useState('snake')
  const { devMode } = useDevMode()

  return (
    <section
      id="arcade"
      className={`relative py-28 px-6 bg-panel/30 backdrop-blur-sm ${devOutline(devMode, 'violet')}`}
    >
      {devMode && <span className={devTagClass('violet')}>‹Arcade /›</span>}
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          index="04 · Playground"
          title="Zona Arcade"
          subtitle="Um mini-console dentro do portfólio. Prova de que código também pode ser divertido."
        />

        <div className="rounded-2xl border border-line bg-panel shadow-[0_0_60px_-20px_rgba(94,234,212,0.15)] overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-line bg-panel-2">
            <Gamepad2 size={16} className="text-cyan" />
            <p className="font-mono text-xs text-mist tracking-widest uppercase">
              douglas-arcade v1.0
            </p>
            <div className="ml-auto flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="w-2.5 h-2.5 rounded-full bg-line" />
              <span className="w-2.5 h-2.5 rounded-full bg-cyan/60" />
            </div>
          </div>

          <div className="flex border-b border-line font-mono text-[11px] sm:text-xs">
            {arcadeGames.map((game) => (
              <button
                key={game.id}
                disabled={!game.available}
                onClick={() => game.available && setActive(game.id)}
                className={`relative flex-1 flex items-center justify-center gap-1.5 px-2 sm:px-4 py-3 text-center transition-colors ${
                  active === game.id
                    ? 'text-cyan'
                    : game.available
                      ? 'text-mist hover:text-fog'
                      : 'text-mist/40 cursor-not-allowed'
                }`}
              >
                <span>{game.label}</span>
                {!game.available && <Lock size={11} />}
                {active === game.id && (
                  <motion.span
                    layoutId="arcade-tab"
                    className="absolute inset-x-3 -bottom-px h-px bg-cyan"
                  />
                )}
                {!game.available && (
                  <span className="absolute top-1 right-1 sm:right-2 text-[8px] sm:text-[9px] uppercase tracking-wider text-violet">
                    em breve
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {active === 'snake' && <SnakeGame />}
            {active === 'memory' && <MemoryGame />}
            {active === 'minesweeper' && <Minesweeper />}
          </div>
        </div>
      </div>
    </section>
  )
}
