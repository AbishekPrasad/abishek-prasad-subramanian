import { motion } from 'framer-motion'
import { HiOutlineExternalLink } from 'react-icons/hi'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolio'

const accentStyles: Record<string, { ring: string; text: string; glow: string; dot: string }> = {
  violet: {
    ring: 'hover:border-violet-400/50',
    text: 'text-violet-400',
    glow: 'group-hover:shadow-[0_0_45px_rgba(139,92,246,0.25)]',
    dot: 'bg-violet-400',
  },
  cyan: {
    ring: 'hover:border-cyan-400/50',
    text: 'text-cyan-400',
    glow: 'group-hover:shadow-[0_0_45px_rgba(34,211,238,0.25)]',
    dot: 'bg-cyan-400',
  },
  pink: {
    ring: 'hover:border-pink-400/50',
    text: 'text-pink-400',
    glow: 'group-hover:shadow-[0_0_45px_rgba(244,114,182,0.25)]',
    dot: 'bg-pink-400',
  },
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Projects" title="Things I've built" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const accent = accentStyles[project.accent] ?? accentStyles.violet
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative flex flex-col glass rounded-2xl p-6 transition-all duration-300 ${accent.ring} ${accent.glow}`}
              >
                <div className="flex items-start justify-between gap-3 mb-1">
                  <span className={`text-xs font-mono uppercase tracking-widest ${accent.text}`}>
                    {project.subtitle}
                  </span>
                  <HiOutlineExternalLink className="text-faint" size={18} />
                </div>

                <h3 className="font-display text-lg font-semibold text-ink mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-muted leading-relaxed mb-4">{project.description}</p>

                <ul className="space-y-2 mb-5">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-2 text-xs text-muted leading-relaxed">
                      <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accent.dot}`} />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-line">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
