import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Experience from './components/Experience.jsx'
import Work from './components/Work.jsx'
import Cartridges from './components/Cartridges.jsx'
import Notes from './components/Notes.jsx'
import Stack from './components/Stack.jsx'
import Cta from './components/Cta.jsx'
import WhyHire from './components/WhyHire.jsx'
import Footer from './components/Footer.jsx'
import useMotion from './motion.js'
import BackToTop from './components/BackToTop.jsx'
import ResumeModal from './components/ResumeModal.jsx'
import ProjectModal from './components/ProjectModal.jsx'

export default function App() {
  useMotion()
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Marquee />
        <Services />
        <Experience />
        <Work />
        <Cartridges />
        <Notes />
        <Stack />
        <Cta />
        <WhyHire />
      </main>
      <Footer />
      <BackToTop />
      <ResumeModal />
      <ProjectModal />
    </>
  )
}
