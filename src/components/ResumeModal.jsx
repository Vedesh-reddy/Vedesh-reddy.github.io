import { useEffect, useRef, useState } from 'react'
import { certification, profile } from '../data.js'
import Icon from './Icon.jsx'

export default function ResumeModal() {
  const [open, setOpen] = useState(false)
  const panel = useRef(null)
  const closeBtn = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    const onOpen = () => {
      lastFocus.current = document.activeElement
      setOpen(true)
    }
    window.addEventListener('resume:open', onOpen)
    return () => window.removeEventListener('resume:open', onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const lenis = window.__lenis
    lenis?.stop()
    document.documentElement.classList.add('modal-open')
    closeBtn.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab' || !panel.current) return
      // Keep keyboard focus inside the dialog.
      const items = [...panel.current.querySelectorAll('a[href], button')]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.documentElement.classList.remove('modal-open')
      lastFocus.current?.focus?.({ preventScroll: true })
    }
  }, [open])

  if (!open) return null

  return (
    <div className="resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-title">
      <div className="resume-modal__backdrop" onClick={() => setOpen(false)} />
      <div className="resume-modal__panel" ref={panel}>
        <header className="resume-modal__head">
          <div className="resume-modal__who">
            <p className="resume-modal__eyebrow"><Icon name="file" size={16} /> Résumé · 1 page PDF</p>
            <h2 id="resume-title">{profile.fullName}</h2>
            <p className="resume-modal__sub">
              Software Engineer · {certification.issuer} {certification.title}
            </p>
          </div>
          <div className="resume-modal__actions">
            <a className="btn btn--orange" href={profile.resume} download data-track="resume_download">
              Download PDF <Icon name="arrow" size={16} className="resume-modal__dl" />
            </a>
            <a className="btn btn--outline" href={profile.resume} target="_blank" rel="noreferrer" data-track="resume_new_tab">
              Open in new tab
            </a>
            <button type="button" className="resume-modal__close" ref={closeBtn} onClick={() => setOpen(false)} aria-label="Close résumé">
              <Icon name="close" size={20} />
            </button>
          </div>
        </header>
        <div className="resume-modal__body" data-lenis-prevent>
          <img
            src="/resume-preview.jpg"
            alt={`Résumé of ${profile.fullName}. Download the PDF for selectable text.`}
            width="1700"
            height="2406"
          />
        </div>
      </div>
    </div>
  )
}
