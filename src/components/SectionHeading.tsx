import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  align = 'left',
}: {
  eyebrow: string
  title: string
  align?: 'left' | 'center'
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}
    >
      <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-cyan-400">
        <span className="h-px w-6 bg-cyan-400/60" />
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-ink">{title}</h2>
    </motion.div>
  )
}
