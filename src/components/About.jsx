import { motion } from 'framer-motion'
import { GraduationCap, Languages } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { profile } from '../data.js'
import useDevMode from '../hooks/useDevMode.jsx'
import { devOutline, devTagClass } from '../lib/devFrame.js'

export default function About() {
  const { devMode } = useDevMode()

  return (
    <section id="sobre" className={`relative py-28 px-6 ${devOutline(devMode, 'violet')}`}>
      {devMode && <span className={devTagClass('violet')}>‹About /›</span>}
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="01 · Sobre" title="Quem sou eu" />

        <div className="grid md:grid-cols-[280px_1fr] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto md:mx-0 w-56 md:w-full max-w-64"
          >
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-cyan/20 to-violet/20 blur-xl" />
            <div className="relative rounded-2xl overflow-hidden border border-line">
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg sm:text-xl leading-relaxed text-fog">
              {profile.summary}
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {profile.education.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-lg border border-line bg-panel px-4 py-4"
                >
                  {item.title.includes('Inglês') ? (
                    <Languages className="text-violet shrink-0 mt-0.5" size={18} />
                  ) : (
                    <GraduationCap className="text-cyan shrink-0 mt-0.5" size={18} />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-fog">{item.title}</p>
                    <p className="text-xs text-mist font-mono mt-0.5">{item.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
