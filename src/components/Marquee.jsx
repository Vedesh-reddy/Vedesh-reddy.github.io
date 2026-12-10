import { marquee } from '../data.js'
import Icon from './Icon.jsx'

export default function Marquee() {
  const row = (copy) =>
    marquee.map((m) => (
      <span className="marquee__item" key={`${copy}-${m}`}>
        <Icon name="sparkle" size={30} />
        {m}
      </span>
    ))
  return (
    <div className="marquee" role="region" aria-label={`Skills: ${marquee.join(', ')}`}>
      <div className="marquee__band" aria-hidden="true" />
      <div className="marquee__strip" aria-hidden="true">
        <div className="marquee__track">
          {row('a')}
          {row('b')}
        </div>
      </div>
    </div>
  )
}
