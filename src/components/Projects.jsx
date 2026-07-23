import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LuExternalLink } from 'react-icons/lu'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { projects, projectFilters } from '../data/content'

const labelFor = (f) => (f === 'MERN' ? 'MERN Stack' : f)

function ProjectCard({ p }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="group rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800/60 overflow-hidden hover:border-brand-400 hover:shadow-xl transition-all"
    >
      <div className="relative h-36 bg-ink-100 dark:bg-ink-900 overflow-hidden">
        {p.image ? (
          <img
            src={p.image}
            alt={p.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <svg
            className="w-full h-full text-ink-200 dark:text-white/5"
            preserveAspectRatio="none"
            viewBox="0 0 200 100"
            fill="currentColor"
          >
            <path d="M0 100 60 40l30 30 40-55 70 85z" />
            <circle cx="150" cy="25" r="12" />
          </svg>
        )}
        <a
          href={p.demo}
          aria-label={`Open ${p.name} live demo`}
          className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-lg bg-white/90 dark:bg-ink-800/90 text-brand-600 opacity-0 group-hover:opacity-100 transition"
        >
          <LuExternalLink className="w-4 h-4" />
        </a>
      </div>
      <div className="p-5">
        <h3 className="font-display font-semibold text-lg">{p.name}</h3>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{p.desc}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2">
          <a
            href={p.demo}
            className="flex-1 text-center text-xs font-semibold py-2 rounded-lg accent-btn text-white"
          >
            Live Demo
          </a>
          <a
            href={p.repo}
            className="flex-1 text-center text-xs font-semibold py-2 rounded-lg border border-ink-200 dark:border-white/10 hover:bg-ink-100 dark:hover:bg-white/5 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeading eyebrow="FEATURED PROJECTS" title="Things I've built" />

        <Reveal className="mt-9 flex flex-wrap justify-center gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
                filter === f
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : 'border-ink-200 dark:border-white/10 text-ink-500 dark:text-ink-400 hover:border-brand-400 hover:text-brand-600'
              }`}
            >
              {labelFor(f)}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <p className="text-center text-ink-400 mt-8">
            No projects in this category yet — more coming soon.
          </p>
        )}
      </div>
    </section>
  )
}
