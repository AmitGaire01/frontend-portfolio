import { useCallback, useEffect, useState } from 'react'
import { LuChevronLeft, LuChevronRight, LuQuote } from 'react-icons/lu'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { testimonials } from '../data/content'

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = testimonials.length

  const go = useCallback((i) => setIndex((i + count) % count), [count])

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearInterval(timer)
  }, [count])

  return (
    <section className="py-20 md:py-28 bg-ink-50 dark:bg-ink-900/40 border-y border-ink-200/60 dark:border-white/5">
      <div className="max-w-4xl mx-auto px-5">
        <SectionHeading eyebrow="WHAT CLIENTS SAY" title="Kind words" />

        <Reveal className="mt-12 relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((t) => (
              <div key={t.name} className="min-w-full px-1">
                <div className="p-8 md:p-10 rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800/60 text-center">
                  <div className="flex justify-center text-brand-600">
                    <LuQuote className="w-8 h-8 opacity-20" />
                  </div>
                  <p className="mt-3 text-lg md:text-xl text-ink-700 dark:text-ink-200 leading-relaxed">
                    “{t.quote}”
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-600 grid place-items-center font-display font-bold">
                      {initials(t.name)}
                    </span>
                    <div className="text-left">
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-xs text-ink-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="w-10 h-10 grid place-items-center rounded-full border border-ink-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5 transition"
            >
              <LuChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-brand-600' : 'w-2.5 bg-ink-300 dark:bg-white/20'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="w-10 h-10 grid place-items-center rounded-full border border-ink-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5 transition"
            >
              <LuChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
