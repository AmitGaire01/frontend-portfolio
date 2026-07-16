import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, center = true }) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      <p className="text-xs font-bold tracking-[0.2em] text-brand-600 mb-3">{eyebrow}</p>
      <h2 className="font-display font-bold text-3xl md:text-4xl">{title}</h2>
    </Reveal>
  )
}
