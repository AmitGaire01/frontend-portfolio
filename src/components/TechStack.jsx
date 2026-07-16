import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiNodedotjs,
  SiMongodb,
} from 'react-icons/si'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { techStack } from '../data/content'

const iconMap = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  git: SiGit,
  github: SiGithub,
  node: SiNodedotjs,
  mongodb: SiMongodb,
}

export default function TechStack() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeading eyebrow="TECH STACK" title="Tools I work with" />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map((tech, i) => {
            const Icon = iconMap[tech.icon]
            return (
              <Reveal key={tech.name} delay={(i % 6) * 0.05}>
                <div className="group h-full flex flex-col items-center justify-center gap-3 py-7 rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800/60 hover:border-brand-400 hover:shadow-lg hover:-translate-y-1.5 transition-all">
                  <Icon
                    className="w-9 h-9 text-ink-500 dark:text-ink-300 group-hover:scale-110 transition-transform"
                    style={{ color: tech.icon !== 'nextjs' && tech.icon !== 'github' ? tech.color : undefined }}
                  />
                  <span className="text-sm font-semibold">{tech.name}</span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
