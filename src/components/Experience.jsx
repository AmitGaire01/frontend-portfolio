import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { timeline } from '../data/content'

const dotTone = {
  brand: 'bg-brand-600 ring-brand-100 dark:ring-brand-900/40',
  'brand-light': 'bg-brand-400 ring-brand-100 dark:ring-brand-900/40',
  muted: 'bg-ink-300 dark:bg-ink-600 ring-ink-100 dark:ring-ink-800',
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-ink-50 dark:bg-ink-900/40 border-y border-ink-200/60 dark:border-white/5"
    >
      <div className="max-w-2xl mx-auto px-5">
        <SectionHeading eyebrow="EXPERIENCE & EDUCATION" title="My journey so far" />

        <ol className="mt-12 relative border-l-2 border-ink-200 dark:border-white/10 pl-6 space-y-8">
          {timeline.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.08} className="relative">
              <span
                className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full ring-4 ${dotTone[item.tone]}`}
              />
              <p className="text-xs font-semibold text-brand-600">{item.period}</p>
              <h3 className="font-display font-semibold text-lg mt-0.5">{item.title}</h3>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{item.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
