import { useState } from 'react'
import { LuMail, LuPhone, LuMapPin, LuSend } from 'react-icons/lu'
import Reveal from './Reveal'
import Socials from './Socials'
import { profile } from '../data/content'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const contactRows = [
  { icon: LuMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: LuPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: LuMapPin, label: 'Location', value: profile.location },
]

const fieldBase =
  'w-full px-4 py-3 rounded-xl border bg-ink-50 dark:bg-ink-900 focus:outline-none focus:ring-2 transition'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const setField = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    setErrors((err) => ({ ...err, [k]: undefined }))
    setSent(false)
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) next.email = 'Please enter your email.'
    else if (!emailRe.test(values.email.trim())) next.email = "That email doesn't look right."
    if (!values.subject.trim()) next.subject = 'Please add a subject.'
    if (values.message.trim().length < 10) next.message = 'Message should be at least 10 characters.'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) {
      // TODO: wire this to your email service (EmailJS, Formspree, an API route, etc.)
      setSent(true)
      setValues({ name: '', email: '', subject: '', message: '' })
    }
  }

  const border = (k) =>
    errors[k]
      ? 'border-rose-400 focus:ring-rose-400/40'
      : 'border-ink-200 dark:border-white/10 focus:ring-brand-500/50 focus:border-brand-500'

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1fr_1.2fr] gap-12">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.2em] text-brand-600 mb-3">GET IN TOUCH</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300 max-w-md">
            Let's build something amazing together. Tell me a little about what you need and I'll get
            back to you.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            {contactRows.map((r) => {
              const Inner = (
                <>
                  <span className="w-11 h-11 grid place-items-center rounded-xl bg-brand-50 dark:bg-brand-900/30 text-brand-600">
                    <r.icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-ink-400 dark:text-ink-500">{r.label}</p>
                    <p className="font-semibold group-hover:text-brand-600 transition">{r.value}</p>
                  </div>
                </>
              )
              return r.href ? (
                <a key={r.label} href={r.href} className="flex items-center gap-3 group">
                  {Inner}
                </a>
              ) : (
                <div key={r.label} className="flex items-center gap-3 group">
                  {Inner}
                </div>
              )
            })}
          </div>

          <Socials className="mt-8" />
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="p-6 md:p-8 rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800/60 shadow-lg shadow-ink-900/5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-1.5">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Jane Doe"
                  value={values.name}
                  onChange={setField('name')}
                  className={`${fieldBase} ${border('name')}`}
                />
                {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-1.5">
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  value={values.email}
                  onChange={setField('email')}
                  className={`${fieldBase} ${border('email')}`}
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="subject" className="block text-sm font-semibold mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Project inquiry"
                value={values.subject}
                onChange={setField('subject')}
                className={`${fieldBase} ${border('subject')}`}
              />
              {errors.subject && <p className="text-xs text-rose-500 mt-1">{errors.subject}</p>}
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="block text-sm font-semibold mb-1.5">
                Your Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Tell me about your project..."
                value={values.message}
                onChange={setField('message')}
                className={`${fieldBase} resize-none ${border('message')}`}
              />
              {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 accent-btn text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40 transition"
            >
              Send Message
              <LuSend className="w-4 h-4" />
            </button>

            {sent && (
              <p className="mt-4 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Thanks! Your message looks good — I'll be in touch soon.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
