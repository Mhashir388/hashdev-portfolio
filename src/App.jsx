import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact, { waLink } from './components/Contact'
import WhatsAppIcon from './components/WhatsAppIcon'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <a className="wa-float" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon />
      </a>
      <footer><div className="wrap">© 2026 Muhammad Hashir Rasheed</div></footer>
    </>
  )
}
