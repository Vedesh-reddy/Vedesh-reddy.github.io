import { experience } from '../data.js'

export default function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="exp-title">
      <div className="container">
        <h2 id="exp-title" className="h-section h-section--center" data-reveal="mask">
          Experience & <span className="accent">Education</span>
        </h2>
        <ol className="exp">
          {experience.map((e, i) => (
            <li className="exp__row" key={e.role} data-reveal>
              <div className="exp__left">
                <h3>{e.place}</h3>
                {e.placeFull && <p className="exp__full">{e.placeFull}</p>}
                <p className="exp__when">{e.when}</p>
                {e.current && <span className="exp__now"><i aria-hidden="true" />Now</span>}
              </div>
              <div className={`exp__dot${i % 2 ? ' exp__dot--dark' : ''}`} aria-hidden="true" />
              <div className="exp__right">
                <h4>{e.role}</h4>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
