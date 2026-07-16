import { FaGithub, FaLinkedinIn, FaEnvelope, FaCode, FaXTwitter } from 'react-icons/fa6'
import { socials } from '../data/content'

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  mail: FaEnvelope,
  code: FaCode,
  x: FaXTwitter,
}

export default function Socials({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => {
        const Icon = iconMap[s.key]
        return (
          <a
            key={s.key}
            href={s.href}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={s.label}
            className="w-10 h-10 grid place-items-center rounded-xl border border-ink-200 dark:border-white/10 text-ink-400 dark:text-ink-500 hover:text-brand-600 hover:border-brand-400 transition"
          >
            <Icon className="w-[18px] h-[18px]" />
          </a>
        )
      })}
    </div>
  )
}
