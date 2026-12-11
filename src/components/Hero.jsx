import { profile } from '../data.js'
import { openResume } from '../resume.js'
import Icon from './Icon.jsx'
import Count from './Count.jsx'
import CertBadge from './CertBadge.jsx'
import { CircleBadge, DotGrid, Squiggle } from './Deco.jsx'

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__top">
        <div className="hero__hello">
          <span>Hello!</span>
          <svg className="doodle doodle--hello" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M8 18 15 4M20 22 34 10M24 32l12-2" />
          </svg>
        </div>
        </div>

        <h1 id="hero-title" className="hero__title">
          I’m <span className="accent name-mark">{profile.name}<Squiggle className="name-mark__line" /></span>,<br className="hero__br" /> {profile.role}
        </h1>

        <div className="hero__stage">
          <CircleBadge className="hero__badge" text="SALESFORCE CERTIFIED ✦ B2C COMMERCE DEVELOPER ✦ " href="#projects" label="See my work" />

          <div className="hero__quote" data-reveal="left">
            <Icon name="quote" size={36} />
            <p>I build storefronts that sell, checkouts that don’t break, and integrations that just work.</p>
            <a className="scroll-cue" href="#about"><span className="scroll-cue__mouse" aria-hidden="true" />Scroll to explore</a>
          </div>

          <div className="hero__visual">
            <DotGrid className="hero__dots" cols={7} rows={6} />
            <div className="hero__arc" data-parallax="0.12" aria-hidden="true" />
            <CertBadge />
            <img
              className="hero__photo"
              src={profile.photo}
              alt="Vedesh Reddy smiling, wearing a dark hoodie"
              width="759"
              height="774"
              fetchpriority="high"
            />
            <div className="hero__cta">
              <a className="btn btn--orange" href="#projects">
                Projects <Icon name="arrow" size={22} />
              </a>
              <a className="btn btn--ghost-light" href="#contact" data-track="hire_me_click" data-track-label="hero">Hire me</a>
            </div>
          </div>

          <div className="hero__exp" data-reveal="right">
            <div className="hero__sparks" aria-hidden="true">
              <Icon name="sparkle" size={22} /><Icon name="sparkle" size={22} /><Icon name="sparkle" size={22} />
            </div>
            <p className="hero__exp-value">~<Count value="2" /> Years</p>
            <p className="hero__exp-label">Building enterprise commerce</p>
            <button type="button" className="hero__resume" onClick={openResume}>
              <Icon name="file" size={16} /> View résumé <Icon name="arrow" size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
