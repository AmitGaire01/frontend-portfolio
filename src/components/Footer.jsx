import Socials from './Socials'
import { navItems } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-ink-200/60 dark:border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2 font-display font-bold">
          <span className="grid place-items-center w-9 h-9 rounded-xl accent-btn text-white">AG</span>
          <span>Amit Gaire</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-500 dark:text-ink-400">
          {navItems
            .filter((n) => n.id !== 'experience')
            .map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-brand-600 transition">
                {n.label}
              </a>
            ))}
        </nav>

        <Socials />
      </div>
      <p className="mt-8 text-center text-xs text-ink-400">
        © {new Date().getFullYear()} Amit Gaire. All rights reserved.
      </p>
    </footer>
  )
}
