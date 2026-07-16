import { LuMapPin, LuMail, LuGraduationCap, LuClock } from "react-icons/lu";
import Reveal from "./Reveal";
import { profile } from "../data/content";
import profileImage from "../assets/amit_pfp.jpeg";

const facts = [
  { icon: LuMapPin, label: "Location", value: profile.location },
  { icon: LuMail, label: "Email", value: profile.email },
  { icon: LuGraduationCap, label: "Education", value: profile.education },
  {
    icon: LuClock,
    label: "Availability",
    value: profile.availability,
    accent: true,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-ink-50 dark:bg-ink-900/40 border-y border-ink-200/60 dark:border-white/5"
    >
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[340px_1fr] gap-12 items-center">
        <Reveal>
          <div className="aspect-[4/5] rounded-2xl border border-ink-200 dark:border-white/10 bg-white dark:bg-ink-800 shadow-lg overflow-hidden">
            <img
              src={profileImage}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs font-bold tracking-[0.2em] text-brand-600 mb-3">
            ABOUT ME
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
            Turning ideas into <br className="hidden md:block" />
            interactive web experiences.
          </h2>
          <p className="mt-5 text-ink-600 dark:text-ink-300 leading-relaxed max-w-2xl">
            I'm a passionate Frontend Developer who loves building modern,
            responsive and user-friendly web applications. I care about clean
            architecture, performance budgets and interfaces that feel
            effortless to use.
          </p>

          <dl className="mt-7 grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-xl text-sm">
            {facts.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <span className="text-brand-600">
                  <f.icon className="w-5 h-5" />
                </span>
                <div>
                  <dt className="text-ink-400 dark:text-ink-500">{f.label}</dt>
                  <dd
                    className={`font-semibold ${
                      f.accent ? "text-emerald-600 dark:text-emerald-400" : ""
                    }`}
                  >
                    {f.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 font-semibold px-5 py-3 rounded-xl border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white transition"
          >
            More About Me
          </a>
        </Reveal>
      </div>
    </section>
  );
}
