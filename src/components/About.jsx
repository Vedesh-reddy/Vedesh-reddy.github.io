import { aboutSkills, profile } from '../data.js'
import Icon from './Icon.jsx'
import Count from './Count.jsx'
import { openResume } from '../resume.js'
import { DashedCircle, DotGrid } from './Deco.jsx'

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__visual" data-reveal="left">
          <DotGrid className="about__dots" cols={6} rows={6} />
          <DashedCircle className="about__circle" />
          <div className="about__card">
            <div className="about__arch" data-parallax="0.1" aria-hidden="true" />
            <img src={profile.photo} alt="" width="759" height="774" decoding="async" />
          </div>
          <div className="badge badge--orange">
            <Icon name="shield" size={34} />
            <div>
              <strong><Count value="100+" /></strong>
              <span>Pages Shipped</span>
            </div>
          </div>
          <div className="badge badge--white">
            <Icon name="medal" size={30} />
            <div>
              <strong><Count value="5" /> Live</strong>
              <span>Enterprise Storefronts</span>
            </div>
          </div>
        </div>

        <div className="about__copy" data-reveal="right">
          <p className="kicker">About Me</p>
          <h2 id="about-title" className="h-section" data-reveal="mask">
            Building <span className="accent">Storefronts</span> That Sell
          </h2>
          <p className="about__text">
            I’m Vedesh Reddy Janga, a Salesforce Certified B2C Commerce Developer at Cloud Odyssey. I build and support enterprise storefronts for brands like beYon by Titan, C. Krishniah Chetty and Khazana: from a full storefront revamp shipped in two weeks to OCAPI Job Services, OMS integrations and store locator experiences. I’ve also published 13 open-source SFCC cartridges, work in React and Node.js, and I’m pursuing an M.Tech in AI & ML at BITS Pilani.
          </p>
          <ul className="chips" data-stagger="pop">
            {aboutSkills.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <div className="about__actions">
            <a className="btn btn--orange" href="#contact">Hire Me <Icon name="arrow" size={18} /></a>
            <button type="button" className="btn btn--outline" onClick={openResume}><Icon name="file" size={18} /> View Résumé</button>
          </div>
        </div>
      </div>
    </section>
  )
}
