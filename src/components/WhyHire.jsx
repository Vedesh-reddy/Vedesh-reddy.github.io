import { profile, whyStats } from '../data.js'
import Count from './Count.jsx'
import { Starburst } from './Deco.jsx'

export default function WhyHire() {
  return (
    <section className="why" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__visual" data-reveal="left">
          <div className="why__arch" data-parallax="0.1" aria-hidden="true" />
          <Starburst className="why__star" />
          <img src={profile.photo} alt="" width="759" height="774" decoding="async" />
        </div>
        <div className="why__copy" data-reveal="right">
          <h2 id="why-title" className="h-section" data-reveal="mask">
            Why <span className="accent">Hire me</span>?
          </h2>
          <p>
            I’ve shipped real features on storefronts that take real orders every day, so I care about the details that cost money when they break: checkout edge cases, payment callbacks, slow pages and production bugs. I work across the stack and own work end to end.
          </p>
          <dl className="why__stats" data-stagger="up">
            {whyStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd><Count value={s.value} /></dd>
              </div>
            ))}
          </dl>
          <a className="btn btn--big" href={`mailto:${profile.email}`}>Hire me</a>
        </div>
      </div>
    </section>
  )
}
