import { cartridges, profile } from '../data.js'
import Icon from './Icon.jsx'
import Count from './Count.jsx'
import { DotGrid } from './Deco.jsx'

export default function Cartridges() {
  const count = cartridges.filter((c) => c.repo.startsWith('sfcc-')).length
  return (
    <section className="carts" id="cartridges" aria-labelledby="carts-title">
      <div className="container carts__grid">
        <div className="carts__intro">
          <div className="carts__sticky" data-reveal="left">
            <p className="kicker">Open source</p>
            <h2 id="carts-title" className="h-section">
              Custom SFCC <span className="accent">Cartridges</span>
            </h2>
            <div className="carts__num">
              <DotGrid className="carts__dots" cols={9} rows={6} gap={14} r={1.6} />
              <p className="carts__big"><Count value={`${count}`} /></p>
            </div>
            <p className="carts__text">
              Production-style SFRA cartridges I’ve designed and published, each with tests and illustrated docs: loyalty, wallets, marketplaces, memberships, analytics and more.
            </p>
            <a className="btn btn--orange" href={profile.github} target="_blank" rel="noreferrer" data-track="github_click" data-track-label="cartridges">
              <Icon name="github" size={20} /> View on GitHub
            </a>
          </div>
        </div>

        <ul className="carts__list" data-stagger="up">
          {cartridges.map((c) => (
            <li key={c.repo}>
              <a className="cart-card" href={`${profile.github}/${c.repo}`} target="_blank" rel="noreferrer" data-track="cartridge_click" data-track-label={c.repo}>
                <span className="cart-card__icon" aria-hidden="true"><Icon name={c.icon} size={22} /></span>
                <span className="cart-card__name">{c.name}</span>
                <code className="cart-card__repo">{c.repo}</code>
                <span className="cart-card__text">{c.text}</span>
                <span className="cart-card__go" aria-hidden="true"><Icon name="arrow" size={16} /></span>
                <span className="sr-only"> (GitHub, opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
