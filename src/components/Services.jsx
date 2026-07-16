import { LuMonitorSmartphone, LuAtom, LuWaypoints, LuZap } from 'react-icons/lu'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { services } from '../data/content'

const iconMap = {
  responsive: LuMonitorSmartphone,
  react: LuAtom,
  api: LuWaypoints,
  performance: LuZap,
}

export default function Services() {
  return (
    <section className="py-20 md:py-28 bg-ink-50 dark:bg-ink-900/40 border-y border-ink-200/60 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeading eyebrow="WHAT I BUILD" title="Services I offer" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="h-full p-6 rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800/60 hover:border-brand-400 hover:shadow-lg hover:-translate-y-1.5 transition-all">
                  <span className="w-12 h-12 grid place-items-center rounded-xl bg-brand-50 dark:bg-brand-900/30 text-brand-600 mb-4">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="font-display font-semibold text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
