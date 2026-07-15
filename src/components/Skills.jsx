import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { skills } from '../data.js'
import useDevMode from '../hooks/useDevMode.jsx'
import { devOutline, devTagClass } from '../lib/devFrame.js'

export default function Skills() {
  const { devMode } = useDevMode()

  return (
    <section
      id="habilidades"
      className={`relative py-28 px-6 bg-panel/30 backdrop-blur-sm ${devOutline(devMode, 'emerald')}`}
    >
      {devMode && <span className={devTagClass('emerald')}>‹Skills /›</span>}
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="02 · Stack"
          title="Habilidades"
          subtitle="Tecnologias que uso no dia a dia para construir produtos web do banco de dados à interface."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((skill, i) => {
            const Icon = Icons[skill.icon] ?? Icons.Code2
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center justify-center gap-3 rounded-xl border border-line bg-panel px-4 py-8 text-center transition-colors hover:border-cyan/50"
              >
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  className="text-mist group-hover:text-cyan transition-colors"
                />
                <span className="font-mono text-xs text-fog tracking-wide">
                  {skill.name}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
