import { LuMail, LuPhone, LuMapPin } from "react-icons/lu";
import Reveal from "./Reveal";
import Socials from "./Socials";
import { profile } from "../data/content";

const contactRows = [
  {
    icon: LuMail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: LuPhone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  { icon: LuMapPin, label: "Location", value: profile.location },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.2em] text-brand-600 mb-3">
            LET'S CONNECT
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
            Get in Touch
          </h2>

          <div className="mt-8 space-y-4 text-sm">
            {contactRows.map((r) => {
              const Inner = (
                <>
                  <span className="w-11 h-11 grid place-items-center rounded-xl bg-brand-50 dark:bg-brand-900/30 text-brand-600">
                    <r.icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-ink-400 dark:text-ink-500">{r.label}</p>
                    <p className="font-semibold group-hover:text-brand-600 transition">
                      {r.value}
                    </p>
                  </div>
                </>
              );
              return r.href ? (
                <a
                  key={r.label}
                  href={r.href}
                  className="flex items-center gap-3 group"
                >
                  {Inner}
                </a>
              ) : (
                <div key={r.label} className="flex items-center gap-3 group">
                  {Inner}
                </div>
              );
            })}
          </div>

          <Socials className="mt-8" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="p-6 md:p-8 rounded-2xl border border-brand-200 dark:border-brand-500/20 bg-brand-50/60 dark:bg-brand-900/10">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-brand-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              AVAILABLE NOW
            </div>
            <h3 className="mt-3 font-display font-bold text-2xl md:text-3xl">
              Open to Opportunities
            </h3>
            <p className="mt-2 text-ink-600 dark:text-ink-300">
              Typically responds within 24 hours
            </p>

            <div className="mt-6 pt-5 border-t border-brand-200/70 dark:border-brand-500/20 space-y-2 text-sm font-mono">
              <p className="text-emerald-600 dark:text-emerald-400">
                ✓ Status: Active
              </p>
              <p className="text-ink-600 dark:text-ink-300">
                $ Ready for challenges
              </p>
              <p className="text-brand-600"># frontend_developer</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
