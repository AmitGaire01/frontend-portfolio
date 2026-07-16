import { LuAward } from 'react-icons/lu'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { certificates } from '../data/content'

export default function Certificates() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeading eyebrow="CERTIFICATES" title="Learning, verified" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certificates.map((c, i) => (
            <Reveal key={c} delay={i * 0.08}>
              <div className="h-full p-6 rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800/60 text-center hover:border-brand-400 hover:shadow-lg hover:-translate-y-1.5 transition-all">
                <span className="inline-grid place-items-center w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-900/30 text-brand-600 mb-4">
                  <LuAward className="w-7 h-7" />
                </span>
                <h3 className="font-display font-semibold">{c}</h3>
                <p className="text-xs text-ink-400 mt-1">Certificate</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
