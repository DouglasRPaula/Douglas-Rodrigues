import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '../data.js'
import useDevMode from '../hooks/useDevMode.jsx'
import { devOutline, devTagClass } from '../lib/devFrame.js'

const NerdCore3D = lazy(() => import('./NerdCore3D.jsx'))

export default function Hero() {
  const { devMode } = useDevMode()

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center overflow-hidden noise-bg ${devOutline(devMode, 'cyan')}`}
    >
      {devMode && <span className={devTagClass('cyan')}>‹Hero /›</span>}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink pointer-events-none z-10" />

      <div className="relative max-w-6xl mx-auto w-full px-6 pt-24 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-mono text-sm text-cyan mb-4 flex items-center gap-2">
            <span className="w-8 h-px bg-cyan" />
            olá, eu sou
          </p>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-fog leading-[1.05]">
            {profile.name}
          </h1>
          <h2 className="mt-3 text-xl sm:text-2xl font-mono text-gradient font-semibold">
            {profile.title}
          </h2>
          <p className="mt-6 max-w-md text-mist leading-relaxed">
            Construindo aplicações web escaláveis com Java, JavaScript e o
            ecossistema Node.js — do banco de dados à interface.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-cyan text-ink font-mono text-sm font-semibold hover:bg-emerald transition-colors"
            >
              <Download size={16} />
              Baixar currículo
            </a>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-line text-fog font-mono text-sm hover:border-cyan hover:text-cyan transition-colors"
            >
              <Mail size={16} />
              Contato
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative w-full max-w-3xl max-h-[60vh] aspect-square mx-auto"
        >
          <Suspense fallback={null}>
            <NerdCore3D />
          </Suspense>
          <span className="hidden md:block absolute bottom-2 right-2 font-mono text-[10px] text-mist/40 pointer-events-none">
            // duplo clique na cena = glitch
          </span>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist hover:text-cyan transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Rolar para a próxima seção"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  )
}
