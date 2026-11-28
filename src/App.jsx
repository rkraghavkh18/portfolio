import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Achievements from './components/Achievements.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './data.js'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t border-ink-800">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-8 sm:px-6">
          <p className="font-mono text-xs text-mist-400">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-xs text-mist-400">Built with React, Vite &amp; Tailwind</p>
        </div>
      </footer>
    </>
  )
}
