import { useEffect, useState } from 'react'
import { LuSun, LuMoon, LuMenu, LuX } from 'react-icons/lu'
import { navItems } from '../data/content'

export default function Navbar({ dark, toggleTheme, active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 glass bg-white/70 dark:bg-ink-950/70 border-b border-ink-200/60 dark:border-white/5 transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="grid place-items-center w-9 h-9 rounded-xl accent-btn text-white shadow-lg shadow-brand-600/25">
            AG
          </span>
          <span className="tracking-tight">
            Amit<span className="text-brand-600">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-500 dark:text-ink-300">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${active === item.id ? 'is-active text-brand-600' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-10 h-10 grid place-items-center rounded-xl border border-ink-200 dark:border-white/10 text-ink-600 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-white/5 transition"
          >
            {dark ? <LuSun className="w-5 h-5" /> : <LuMoon className="w-5 h-5" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center accent-btn text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40 transition"
          >
            Hire Me
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 grid place-items-center rounded-xl border border-ink-200 dark:border-white/10"
          >
            {open ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink-200/60 dark:border-white/5 bg-white dark:bg-ink-950">
          <div className="px-5 py-4 flex flex-col gap-1 text-sm font-medium">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-ink-100 dark:hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 text-center accent-btn text-white font-semibold px-4 py-2.5 rounded-xl"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
