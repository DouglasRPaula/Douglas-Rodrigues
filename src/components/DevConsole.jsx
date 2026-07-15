import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TerminalSquare } from 'lucide-react'
import useDevMode from '../hooks/useDevMode.jsx'

const BOOT_LOGS = [
  '[system] Iniciando dev console...',
  '[PostgreSQL] Connection established. Fetching skills...',
  '[GraphQL] Schema resolvido — 12 tipos carregados',
  'Loading elemento_pep_diagrama... OK',
  '[node] Servidor mock ouvindo em :3000',
  '[react] Hidratação concluída em 42ms',
  '[auth] Sessão validada ✓',
  'Status da mensagem de rede: Enviada',
  '[cache] Warm-up completo — 0 misses',
  '[system] Pronto. Bem-vindo(a), dev.',
]

export default function DevConsole() {
  const { devMode } = useDevMode()
  const [lines, setLines] = useState([])
  const [collapsed, setCollapsed] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!devMode) {
      setLines([])
      return undefined
    }
    setCollapsed(false)
    setLines([])
    let cancelled = false
    const timers = BOOT_LOGS.map((line, i) =>
      setTimeout(() => {
        if (!cancelled) setLines((prev) => [...prev, line])
      }, 220 * i + 150)
    )
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [devMode])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  return (
    <AnimatePresence>
      {devMode && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          className="fixed bottom-0 inset-x-0 z-40 border-t border-cyan/30 bg-ink/95 backdrop-blur-md font-mono text-xs"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-line">
            <span className="flex items-center gap-2 text-cyan">
              <TerminalSquare size={14} />
              system-console
            </span>
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="text-mist hover:text-fog transition-colors"
            >
              {collapsed ? 'expandir' : 'minimizar'}
            </button>
          </div>
          {!collapsed && (
            <div ref={scrollRef} className="h-40 overflow-y-auto px-4 py-3 space-y-1">
              {lines.map((line, i) => (
                <p key={i} className="text-emerald/90">
                  <span className="text-mist mr-2">{String(i + 1).padStart(2, '0')}</span>
                  {line}
                </p>
              ))}
              <span className="inline-block w-2 h-3 bg-cyan animate-blink align-middle" />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
