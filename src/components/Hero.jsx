import { LuArrowRight, LuDownload } from 'react-icons/lu'
import Reveal from './Reveal'
import Socials from './Socials'
import { profile } from '../data/content'

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] bg-brand-200/40 dark:bg-brand-700/10 blur-3xl rounded-full" />

      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center relative">
        <Reveal>
          <p className="text-sm font-semibold text-brand-600 mb-3 tracking-wide">Hi, I'm</p>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl leading-[1.05] tracking-tight">
            <span className="accent-text">{profile.name}</span>
          </h1>
          <p className="mt-3 text-xl md:text-2xl font-display font-semibold text-ink-700 dark:text-ink-200">
            {profile.role}
          </p>
          <p className="mt-2 text-ink-500 dark:text-ink-400 font-medium">{profile.stackLine}</p>
          <p className="mt-5 max-w-md text-ink-600 dark:text-ink-300 leading-relaxed">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 accent-btn text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40 transition"
            >
              View Projects
              <LuArrowRight className="w-4 h-4" />
            </a>
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center gap-2 font-semibold px-5 py-3 rounded-xl border border-ink-200 dark:border-white/10 hover:bg-ink-100 dark:hover:bg-white/5 transition"
            >
              <LuDownload className="w-4 h-4" />
              Download CV
            </a>
          </div>

          <Socials className="mt-8" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-ink-200 dark:border-white/10 bg-ink-50 dark:bg-ink-900 shadow-xl shadow-ink-900/5 overflow-hidden transition-transform hover:-translate-y-1.5">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-200 dark:border-white/10">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-ink-400 font-mono">developer.jsx</span>
            </div>
            <pre className="p-5 text-[13px] leading-relaxed font-mono overflow-x-auto no-bar">
              <code>
                <span className="text-brand-600">const</span> <span className="text-sky-500">developer</span> = {'{'}
                {'\n'}  <span className="text-emerald-500">name</span>: <span className="text-amber-500">'Amit Gaire'</span>,
                {'\n'}  <span className="text-emerald-500">role</span>: <span className="text-amber-500">'Frontend Developer'</span>,
                {'\n'}  <span className="text-emerald-500">stack</span>: [<span className="text-amber-500">'React'</span>, <span className="text-amber-500">'Next.js'</span>, <span className="text-amber-500">'Tailwind'</span>],
                {'\n'}  <span className="text-emerald-500">location</span>: <span className="text-amber-500">'Nepal'</span>,
                {'\n'}  <span className="text-emerald-500">available</span>: <span className="text-brand-600">true</span>,
                {'\n'}  <span className="text-emerald-500">build</span>() {'{'}
                {'\n'}    <span className="text-brand-600">return</span> <span className="text-amber-500">'clean, fast, accessible UI'</span>;
                {'\n'}  {'}'},
                {'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
