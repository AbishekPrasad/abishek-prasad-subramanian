import { motion } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import { FiMail, FiLinkedin } from 'react-icons/fi'
import HeroCanvas from './canvas/HeroCanvas'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-24">
      <HeroCanvas />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-sm text-cyan-400 tracking-widest uppercase mb-4"
        >
          Hi, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl text-ink"
        >
          {profile.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-gradient"
        >
          {profile.role}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-xl text-base sm:text-lg text-muted"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(139,92,246,0.35)] hover:shadow-[0_0_45px_rgba(139,92,246,0.55)] transition-shadow"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line-strong px-7 py-3 text-sm font-medium text-ink hover:border-violet-400 transition-colors"
          >
            Get In Touch
          </a>

          <div className="flex items-center gap-3 ml-2">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid place-items-center h-11 w-11 rounded-full glass text-ink hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
            >
              <FiMail size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid place-items-center h-11 w-11 rounded-full glass text-ink hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-muted hover:text-cyan-400 transition-colors"
        aria-label="Scroll down"
      >
        <HiArrowDown size={22} />
      </motion.a>
    </section>
  )
}
