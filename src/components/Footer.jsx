import { certification, navLeft, navRight, profile } from '../data.js'
import Icon from './Icon.jsx'
import CertBadge from './CertBadge.jsx'
import Clock from './Clock.jsx'
import { Asterisk } from './Deco.jsx'
import { openResume } from '../resume.js'

export default function Footer() {
  const links = [...navLeft, ...navRight]
  return (
    <footer className="footer" data-nav="dark">
      <div className="container">
        <div className="footer__cta">
          <p className="footer__lead" data-reveal><Asterisk className="footer__ast" /> Have a storefront to build, fix or speed up?</p>
          <a className="footer__email" href={`mailto:${profile.email}`} data-reveal data-track="email_click" data-track-label="footer">
            <span>{profile.email}</span>
            <span className="footer__email-icon" aria-hidden="true"><Icon name="arrow" size={28} /></span>
          </a>
        </div>

        <div className="footer__grid" data-stagger="up">
          <div className="footer__col">
            <h3>Navigate</h3>
            <ul>{links.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}</ul>
          </div>
          <div className="footer__col">
            <h3>Elsewhere</h3>
            <ul>
              {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer" data-track="linkedin_click" data-track-label="footer">LinkedIn <Icon name="arrow" size={14} /></a></li>}
              <li><a href={profile.github} target="_blank" rel="noreferrer" data-track="github_click" data-track-label="footer">GitHub <Icon name="arrow" size={14} /></a></li>
              <li><button type="button" className="footer__linkbtn" onClick={openResume}>Résumé <Icon name="arrow" size={14} /></button></li>
              <li><a href={certification.certificate} target="_blank" rel="noreferrer">Certificate <Icon name="arrow" size={14} /></a></li>
              <li><a href={`mailto:${profile.email}`}>Email <Icon name="arrow" size={14} /></a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3>Based in</h3>
            <p className="footer__place">Bengaluru, India</p>
            <p className="footer__time"><span className="footer__live" aria-hidden="true" /> <Clock /> IST</p>
            <p className="footer__avail">Open to SFCC and full-stack roles.</p>
          </div>
          <div className="footer__col footer__col--cert">
            <h3>Certified</h3>
            <CertBadge variant="footer" />
          </div>
        </div>

        <p className="footer__wordmark" aria-hidden="true" data-reveal="mask">
          Vedesh Reddy<span />
        </p>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <p>This site uses Microsoft Clarity to see how visitors use it. Form fields are masked.</p>
          <a href="#home" className="footer__top">Back to top <Icon name="arrow" size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
