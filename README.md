# Amit Gaire — Frontend Developer Portfolio

A clean, single-page developer portfolio built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **React Icons**. Light/dark mode, scroll-spy navigation, filterable projects, a testimonials slider, and a validated contact form.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build locally
```

Requires Node.js 18+.

## Project structure

```
src/
├── main.jsx            # entry point
├── App.jsx             # composes all sections
├── index.css           # Tailwind layers + the small custom bits
├── data/
│   └── content.js      # ALL text, links, projects, etc. — edit here
├── hooks/
│   ├── useTheme.js      # dark/light with localStorage
│   └── useScrollSpy.js  # active-nav highlighting
└── components/
    ├── Navbar.jsx  Hero.jsx  About.jsx  TechStack.jsx  Services.jsx
    ├── Projects.jsx  Experience.jsx  Certificates.jsx  Testimonials.jsx
    ├── Contact.jsx  Footer.jsx  BackToTop.jsx
    └── Reveal.jsx  SectionHeading.jsx  Socials.jsx
```

## Customizing

- **Content** — everything (name, bio, projects, socials, timeline, testimonials) lives in `src/data/content.js`. Update it there and the whole site follows.
- **Links** — social links, `cvUrl`, and each project's `demo` / `repo` currently point to `#` or placeholder URLs. Replace them with your real ones.
- **Email / phone** — `your.email@gmail.com` and the phone number are placeholders in `content.js`.
- **Colors** — the single violet accent and slate neutrals are defined as `brand` and `ink` in `tailwind.config.js`. The one gradient (name + primary buttons) lives in `.accent-text` / `.accent-btn` inside `src/index.css`.
- **Contact form** — validation is built in; sending is stubbed. Wire the `onSubmit` in `Contact.jsx` to EmailJS, Formspree, or your own API route to actually deliver messages.

## Notes

- Dark mode uses Tailwind's `class` strategy and persists your choice in `localStorage`.
- Animations use Framer Motion and respect the user's reduced-motion setting.
- The GitHub stats block from the original wireframe was intentionally left out.
