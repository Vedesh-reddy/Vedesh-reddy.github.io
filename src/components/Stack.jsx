import { aiTools, sfccSkills, techOrbit } from '../data.js'
import BrandLogo from './Logo3p.jsx'
import Icon from './Icon.jsx'

function Ring({ items, ring }) {
  return (
    <ul className={`orbit__ring orbit__ring--${ring}`} style={{ '--n': items.length }}>
      {items.map((t, i) => (
        <li key={t.name} style={{ '--i': i }}>
          <span className="orbit__node">
            <BrandLogo name={t.logo} size={ring === 'inner' ? 28 : 24} />
            <span className="orbit__label">{t.name}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function Stack() {
  const all = [...techOrbit.inner, ...techOrbit.outer].map((t) => t.name)
  return (
    <section className="stack-sec" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <div className="stack-top">
          <div className="stack-top__copy" data-reveal="left">
            <p className="kicker">What I work with</p>
            <h2 id="stack-title" className="h-section">
              Tools & <span className="accent">Tech Stack</span>
            </h2>
            <p className="stack-top__text">
              Salesforce Commerce Cloud at the centre, with the JavaScript stack, databases and tooling I reach for every day around it.
            </p>

            <div className="sfcc-card">
              <div className="sfcc-card__head">
                <span className="sfcc-card__logo"><BrandLogo name="salesforce" size={30} /></span>
                <div>
                  <p className="sfcc-card__title">Commerce Cloud</p>
                  <p className="sfcc-card__sub">B2C Commerce, SFRA</p>
                </div>
              </div>
              <ul className="sfcc-card__list">
                {sfccSkills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>

          <div className="orbit" data-reveal="scale" role="img" aria-label={`Tech stack: Salesforce Commerce Cloud, ${all.join(', ')}`}>
            <div className="orbit__glow" aria-hidden="true" />
            <Ring items={techOrbit.outer} ring="outer" />
            <Ring items={techOrbit.inner} ring="inner" />
            <div className="orbit__core" aria-hidden="true">
              <BrandLogo name="salesforce" size={54} />
              <span>Commerce Cloud</span>
            </div>
          </div>
        </div>

        <div className="ai-block">
          <div className="ai-block__head" data-reveal>
            <h3>AI-powered workflow</h3>
            <p>The coding agents and assistants in my daily loop.</p>
          </div>
          <div className="ai-grid" data-stagger="up">
            {aiTools.map((t) => (
              <article className="ai-card" key={t.name}>
                <span className="ai-card__logo"><BrandLogo name={t.logo} size={34} /></span>
                <h4>{t.name}</h4>
                <p>{t.text}</p>
                {t.link && (
                  <a href={t.link} target="_blank" rel="noreferrer">
                    {t.linkLabel} <Icon name="arrow" size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
