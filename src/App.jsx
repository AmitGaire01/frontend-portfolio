import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import useTheme from './hooks/useTheme'
import useScrollSpy from './hooks/useScrollSpy'
import { navItems } from './data/content'

export default function App() {
  const { dark, toggle } = useTheme()
  const active = useScrollSpy(navItems.map((n) => n.id))

  return (
    <MotionConfig reducedMotion="user">
      <Navbar dark={dark} toggleTheme={toggle} active={active} />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Services />
        <Projects />
        <Experience />
        <Certificates />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
