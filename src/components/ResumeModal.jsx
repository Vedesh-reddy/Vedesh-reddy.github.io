import { useCallback, useEffect, useState } from 'react'
import { certification, profile } from '../data.js'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'

export default function ResumeModal() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('resume:open', onOpen)
    return () => window.removeEventListener('resume:open', onOpen)
  }, [])

  return (
    <Modal open={open} onClose={close} labelledBy="resume-title" className="resume-modal">
      <div className="modal__head">
        <div>
          <p className="modal__eyebrow"><Icon name="file" size={16} /> Résumé · 1 page PDF</p>
          <h2 id="resume-title">{profile.fullName}</h2>
          <p className="modal__sub">Software Engineer · {certification.issuer} {certification.title}</p>
        </div>
        <div className="modal__actions">
          <a className="btn btn--orange" href={profile.resume} download data-track="resume_download">
            Download PDF <Icon name="arrow" size={16} className="modal__dl" />
          </a>
          <a className="btn btn--outline" href={profile.resume} target="_blank" rel="noreferrer" data-track="resume_new_tab">
            Open in new tab
          </a>
          <button type="button" className="modal__close" data-autofocus onClick={close} aria-label="Close résumé">
            <Icon name="close" size={20} />
          </button>
        </div>
      </div>
      <div className="modal__body resume-modal__body" data-lenis-prevent tabIndex={0} role="region" aria-label="Résumé preview">
        <img src="/resume-preview.webp" alt={`Résumé of ${profile.fullName}. Download the PDF for selectable text.`} width="1700" height="2406" />
      </div>
    </Modal>
  )
}
