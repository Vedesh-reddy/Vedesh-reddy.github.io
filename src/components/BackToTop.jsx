import Icon from './Icon.jsx'

// Floating back-to-top button. motion.js fills the ring with scroll progress and toggles visibility.
export default function BackToTop() {
  return (
    <a href="#home" className="totop" aria-label="Back to top">
      <svg className="totop__ring" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="26" pathLength="1" />
      </svg>
      <Icon name="arrow" size={18} className="totop__icon" />
    </a>
  )
}
