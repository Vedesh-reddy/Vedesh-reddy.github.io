import { useEffect, useState } from 'react'
import { navLeft, navRight } from '../data.js'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { openResume } from '../resume.js'
import ThemeToggle from './ThemeToggle.jsx'

const all = [...navLeft, ...navRight]

export default function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  // Active link: whichever section crosses the middle of the screen.
  useEffect(() => {
    const sections = all.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Glass tint: switch to dark glass while a dark section sits under the bar.
  useEffect(() => {
    const under = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)))
        setDark(under.size > 0)
      },
      { rootMargin: '-40px 0px -94% 0px' }
    )
    document.querySelectorAll('[data-nav="dark"]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const link = (l) => (
    <a
      key={l.id}
      href={`#${l.id}`}
      className={active === l.id ? 'is-active' : undefined}
      aria-current={active === l.id ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {l.label}
    </a>
  )

  return (
    <header className={`nav${dark && !open ? ' nav--dark' : ''}${open ? ' is-open' : ''}`}>
      <div className="nav__bar">
        <a href="#home" className="nav__brand">
          <Logo />
          <span className="sr-only">, back to top</span>
        </a>
        <nav className="nav__links" aria-label="Primary">{all.map(link)}</nav>
        <ThemeToggle />
        <button type="button" className="btn btn--outline nav__resume" onClick={openResume}>
          <Icon name="file" size={16} /> Résumé
        </button>
        <a className="btn btn--orange nav__cta" href="#contact" data-track="hire_me_click" data-track-label="nav">Hire me</a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-drawer"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__toggle-lines" aria-hidden="true"><i /><i /></span>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <nav id="nav-drawer" className="nav__drawer" aria-label="Mobile" hidden={!open}>
        {all.map(link)}
        <button type="button" className="btn btn--outline" onClick={() => { setOpen(false); openResume() }}>
          <Icon name="file" size={16} /> View résumé
        </button>
        <a className="btn btn--orange" href="#contact" onClick={() => setOpen(false)}>Hire me</a>
      </nav>
    </header>
  )
}
