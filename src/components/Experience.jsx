import { motion } from 'framer-motion'
import { Briefcase, Rocket } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { experience } from '../data.js'
import useDevMode from '../hooks/useDevMode.jsx'
import { devOutline, devTagClass } from '../lib/devFrame.js'

export default function Experience() {
  const { devMode } = useDevMode()

  return (
    <section id="experiencia" className={`relative py-28 px-6 ${devOutline(devMode, 'cyan')}`}>
      {devMode && <span className={devTagClass('cyan')}>‹Experience /›</span>}
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          index="03 · Trajetória"
          title="Experiência & Projetos"
          subtitle="Um retrato do meu caminho profissional e do que venho construindo pelo caminho."
        />

        <ol className="relative border-l border-line ml-3">
          {experience.map((item, i) => (
            <motion.li
              key={item.org + item.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="mb-10 ml-8 last:mb-0"
            >
              <span
                className={`absolute -left-[9px] flex items-center justify-center w-4 h-4 rounded-full ring-4 ring-ink ${
                  item.type === 'project' ? 'bg-violet' : 'bg-cyan'
                }`}
              />
              <div className="rounded-xl border border-line bg-panel p-6 hover:border-cyan/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <p className="font-mono text-xs text-cyan uppercase tracking-wider">
                    {item.period}
                  </p>
                  <span className="flex items-center gap-1.5 text-xs text-mist font-mono">
                    {item.type === 'project' ? <Rocket size={13} /> : <Briefcase size={13} />}
                    {item.type === 'project' ? 'projeto' : 'trabalho'}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-fog">{item.role}</h3>
                <p className="text-sm text-violet font-mono mb-3">{item.org}</p>
                <p className="text-mist leading-relaxed">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full border border-line text-[11px] font-mono text-mist"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
