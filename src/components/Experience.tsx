import { motion } from 'framer-motion'
import { HiOutlineBriefcase } from 'react-icons/hi'
import SectionHeading from './SectionHeading'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative border-l border-line ml-3">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-10 pb-4"
            >
              <span className="absolute -left-[15px] top-1 grid place-items-center h-8 w-8 rounded-full bg-surface border border-violet-400/50 text-violet-400">
                <HiOutlineBriefcase size={16} />
              </span>

              <div className="glass rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-xl font-semibold text-ink">{job.role}</h3>
                  <span className="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20">
                    {job.period}
                  </span>
                </div>
                <p className="text-sm text-muted mb-5">
                  {job.company} · {job.location}
                </p>
                <ul className="space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-muted leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
