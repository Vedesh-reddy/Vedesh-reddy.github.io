import { useCallback, useEffect, useState } from 'react'
import { projects } from '../data.js'
import Icon from './Icon.jsx'
import Modal from './Modal.jsx'

const label = (shot) => (shot.endsWith('-plp') ? 'Listing page (PLP)' : shot.endsWith('-pdp') ? 'Product page (PDP)' : 'Home page')

export const openProject = (name) => window.dispatchEvent(new CustomEvent('project:open', { detail: name }))

export default function ProjectModal() {
  const [name, setName] = useState(null)
  const close = useCallback(() => setName(null), [])
  const p = projects.find((x) => x.name === name)

  useEffect(() => {
    const onOpen = (e) => setName(e.detail)
    window.addEventListener('project:open', onOpen)
    return () => window.removeEventListener('project:open', onOpen)
  }, [])

  return (
    <Modal open={!!p} onClose={close} labelledBy="project-title" className="project-modal">
      {p && (
        <>
          <div className="modal__head">
            <div>
              <p className="modal__eyebrow"><span className="modal__dot" aria-hidden="true" /> Case study · {p.category}</p>
              <h2 id="project-title">{p.name}</h2>
              <p className="modal__sub">{p.domain} · Salesforce Commerce Cloud · Cloud Odyssey</p>
            </div>
            <div className="modal__actions">
              <a className="btn btn--orange" href={p.url} target="_blank" rel="noreferrer" data-track="storefront_click" data-track-label={p.name}>
                Visit live site <Icon name="arrow" size={16} />
              </a>
              <button type="button" className="modal__close" data-autofocus onClick={close} aria-label="Close case study">
                <Icon name="close" size={20} />
              </button>
            </div>
          </div>
          <div className="modal__body project-modal__body" data-lenis-prevent tabIndex={0} role="region" aria-label="Case study details">
            <div className="project-modal__grid">
              <div className="project-modal__copy">
                {p.highlight && (
                  <p className="project-modal__highlight">
                    <span>Key contribution</span>
                    {p.highlight}
                  </p>
                )}
                <section>
                  <h3>Overview</h3>
                  <p>{p.text}</p>
                </section>
                <section>
                  <h3>What I built</h3>
                  <ul className="project-modal__list">
                    {p.built.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </section>
                <section>
                  <h3>Stack</h3>
                  <ul className="chips chips--small">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </section>
              </div>
              <div className="project-modal__shots">
                {p.shots.map((s) => (
                  <figure key={s}>
                    <img src={`/projects/${s}.webp`} alt={`${p.name} ${label(s).toLowerCase()}`} decoding="async" width="1280" height="800" />
                    <figcaption>{label(s)}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
