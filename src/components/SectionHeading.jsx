import { motion } from 'framer-motion'

export default function SectionHeading({ index, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mb-14"
    >
      <p className="font-mono text-sm text-cyan mb-2">{index}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-fog tracking-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-mist max-w-xl">{subtitle}</p>}
    </motion.div>
  )
}
