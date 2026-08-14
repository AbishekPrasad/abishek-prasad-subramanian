import { motion } from 'framer-motion'
import { HiOutlineAcademicCap, HiOutlineBadgeCheck } from 'react-icons/hi'
import SectionHeading from './SectionHeading'
import { certifications, education } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Education" title="Academic background & certifications" />

        <div className="grid md:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 glass rounded-2xl p-8 flex gap-5"
          >
            <span className="grid place-items-center h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-violet-300 border border-violet-400/20">
              <HiOutlineAcademicCap size={24} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">{education.degree}</h3>
              <p className="text-sm text-muted mt-1">{education.school}</p>
              <p className="text-sm text-faint mt-1">{education.location}</p>
              <div className="flex gap-4 mt-4 text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                  Class of {education.year}
                </span>
                <span className="px-3 py-1 rounded-full bg-violet-400/10 text-violet-300 border border-violet-400/20">
                  CGPA {education.cgpa}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 glass rounded-2xl p-8"
          >
            <h3 className="font-display text-lg font-semibold text-ink mb-4">Certifications</h3>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex gap-3">
                  <HiOutlineBadgeCheck className="text-cyan-400 shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-sm text-ink leading-snug">{cert.name}</p>
                    <p className="text-xs text-faint mt-0.5">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
