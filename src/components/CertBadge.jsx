import { certification as c } from '../data.js'

// Compact certification card (hero) or a fuller one with links (footer).
export default function CertBadge({ variant = 'hero' }) {
  if (variant === 'footer') {
    return (
      <div className="cert cert--footer">
        <img src={c.badge} alt="Salesforce Certified B2C Commerce Developer badge" width="72" height="70" decoding="async" />
        <div>
          <p className="cert__issuer">{c.issuer}</p>
          <p className="cert__title">{c.title}</p>
          <p className="cert__meta">ID {c.credentialId} · {c.issued}</p>
          <div className="cert__links">
            <a href={c.certificate} target="_blank" rel="noreferrer" data-track="certificate_view">View certificate</a>
            <a href={c.verifyUrl} target="_blank" rel="noreferrer">Verify</a>
          </div>
        </div>
      </div>
    )
  }
  return (
    <a className="cert cert--hero" href={c.certificate} target="_blank" rel="noreferrer" data-track="certificate_view" data-track-label="hero">
      <img src={c.badge} alt="" width="56" height="54" />
      <span>
        <span className="cert__issuer">{c.issuer}</span>
        <span className="cert__title">{c.title}</span>
      </span>
      <span className="sr-only"> (opens the certificate)</span>
    </a>
  )
}
