import { useEffect, useRef, useState } from 'react'
import { projects } from '../data.js'
import Icon from './Icon.jsx'
import { CurvedArrow } from './Deco.jsx'
import { openProject } from './ProjectModal.jsx'
import { track } from '../analytics.js'

const label = (shot) => (shot.endsWith('-plp') ? 'Listing' : shot.endsWith('-pdp') ? 'Product' : 'Home')

function Browser({ p, name }) {
  const [tab, setTab] = useState(0)
  const timer = useRef(null)
  const stop = () => clearInterval(timer.current)
  // On hover, flip through the pages so the card feels alive.
  const start = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || p.shots.length < 2) return
    stop()
    timer.current = setInterval(() => setTab((t) => (t + 1) % p.shots.length), 2200)
  }
  useEffect(() => stop, [])

  return (
    <div className="browser" onMouseEnter={start} onMouseLeave={stop}>
      <div className="browser__bar">
        <span className="browser__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="browser__url"><Icon name="lock" size={12} />{p.domain}<span className="browser__live"><i aria-hidden="true" />Live</span></span>
        <div className="browser__tabs" role="tablist" aria-label={`${name} pages`}>
          {p.shots.map((s, i) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={tab === i ? 'is-active' : undefined}
              onClick={() => { stop(); setTab(i) }}
            >
              {label(s)}
            </button>
          ))}
        </div>
      </div>
      <div className="browser__view">
        {p.shots.map((s, i) => (
          <img
            key={s}
            src={`/projects/${s}.webp`}
            alt={`${name} ${label(s).toLowerCase()} page`}
            className={tab === i ? 'is-active' : undefined}
            loading="lazy"
            width="1280"
            height="800"
          />
        ))}
      </div>
    </div>
  )
}

export default function Work() {
  return (
    <section className="work" id="projects" aria-labelledby="work-title">
      <div className="container">
        <div className="work__head">
          <div>
            <p className="kicker" data-reveal>Live in production</p>
            <h2 id="work-title" className="h-section" data-reveal="mask">
              Storefronts I’ve <span className="accent">Worked On</span>
            </h2>
          </div>
          <div className="work__aside">
            <p className="work__intro" data-reveal>
            Enterprise Salesforce Commerce Cloud sites taking real orders every day. Switch between each site’s home, listing and product pages.
            </p>
            <span className="work__arrow" data-reveal><CurvedArrow /></span>
          </div>
        </div>

        <div className="work__grid" data-stagger="up">
          {projects.map((p, i) => (
            <article className={`work-card${i === 0 ? ' work-card--featured' : ''}`} key={p.name}>
              <Browser p={p} name={p.name} />
              <div className="work-card__body">
                <p className="work-card__cat">{p.category}</p>
                <h3>{p.name}</h3>
                <p className="work-card__text">{p.text}</p>
                {p.highlight && <p className="work-card__highlight"><span>Key contribution</span>{p.highlight}</p>}
                <ul className="chips chips--small">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="work-card__links">
                  <button type="button" className="btn btn--outline work-card__case" onClick={() => { track('case_study_open', p.name); openProject(p.name) }}>
                    Read case study
                  </button>
                  <a className="work-card__link" href={p.url} target="_blank" rel="noreferrer" data-track="storefront_click" data-track-label={p.name}>
                  Visit {p.domain}
                    <span className="work-card__arrow"><Icon name="arrow" size={16} /></span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
