import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiPhone } from 'react-icons/fi'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-cyan-400"
        >
          <span className="h-px w-6 bg-cyan-400/60" />
          Contact
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-ink"
        >
          Let's build something <span className="text-gradient">great together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-muted max-w-lg mx-auto"
        >
          I'm actively looking for entry-level Software Developer / Software Engineer roles.
          Reach out — I'd love to talk about how I can contribute to your team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(139,92,246,0.35)] hover:shadow-[0_0_45px_rgba(139,92,246,0.55)] transition-shadow"
          >
            <FiMail /> {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3 text-sm font-medium text-ink hover:border-violet-400 transition-colors"
          >
            <FiLinkedin /> LinkedIn
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3 text-sm font-medium text-ink hover:border-violet-400 transition-colors"
          >
            <FiPhone /> {profile.phone}
          </a>
        </motion.div>
      </div>

      <footer className="mt-24 border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-faint">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>This isn't the end.</p>
        </div>
      </footer>
    </section>
  )
}
