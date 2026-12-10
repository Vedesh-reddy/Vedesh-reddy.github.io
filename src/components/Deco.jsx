import { useId } from 'react'

// Decorative vector pieces. All are aria-hidden; colour comes from `currentColor`.

export function DotGrid({ cols = 8, rows = 6, gap = 16, r = 2, className = '' }) {
  return (
    <svg className={`deco dot-grid ${className}`} width={cols * gap} height={rows * gap} viewBox={`0 0 ${cols * gap} ${rows * gap}`} aria-hidden="true">
      {Array.from({ length: rows }).map((_, y) =>
        Array.from({ length: cols }).map((__, x) => (
          <circle key={`${x}-${y}`} cx={x * gap + gap / 2} cy={y * gap + gap / 2} r={r} fill="currentColor" />
        ))
      )}
    </svg>
  )
}

// Hand-drawn underline; draws itself in (see .draw in CSS).
export function Squiggle({ className = '' }) {
  return (
    <svg className={`deco squiggle ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M3 15 C 50 5, 95 20, 150 11 S 250 4, 297 14" />
    </svg>
  )
}

// Spinning circular text badge with an arrow in the middle.
export function CircleBadge({ text, href, label, className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <a className={`circle-badge ${className}`} href={href} aria-label={label}>
      <svg className="circle-badge__ring" viewBox="0 0 160 160" aria-hidden="true">
        <defs>
          <path id={`cb-${id}`} d="M80 80 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0" />
        </defs>
        <text>
          <textPath href={`#cb-${id}`} startOffset="0" textLength="385" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="circle-badge__core" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  )
}

// 12-point starburst.
export function Starburst({ points = 12, className = '' }) {
  const pts = []
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points - Math.PI / 2
    const rad = i % 2 ? 31 : 50
    pts.push(`${(50 + rad * Math.cos(a)).toFixed(2)},${(50 + rad * Math.sin(a)).toFixed(2)}`)
  }
  return (
    <svg className={`deco starburst ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={pts.join(' ')} fill="currentColor" />
    </svg>
  )
}

export function Asterisk({ className = '' }) {
  return (
    <svg className={`deco asterisk ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="square">
        <path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" />
      </g>
    </svg>
  )
}

// Hand-drawn curved arrow pointing down-left.
export function CurvedArrow({ className = '' }) {
  return (
    <svg className={`deco curved-arrow ${className}`} viewBox="0 0 120 110" fill="none" aria-hidden="true">
      <path className="draw" pathLength="1" d="M108 6 C 112 48, 86 82, 22 92" />
      <path className="draw draw--late" pathLength="1" d="M38 78 L 20 93 L 40 104" />
    </svg>
  )
}

// Paper plane with a dashed flight path.
export function PaperPlane({ className = '' }) {
  return (
    <svg className={`deco paper-plane ${className}`} viewBox="0 0 260 120" fill="none" aria-hidden="true">
      <path className="paper-plane__trail" pathLength="1" d="M4 108 C 60 112, 70 40, 120 52 S 170 100, 196 46" />
      <g className="paper-plane__plane" transform="translate(196 18) rotate(-18)">
        <path d="M0 22 L 56 0 L 40 52 L 26 34 Z" fill="var(--orange)" stroke="var(--black)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M56 0 L 26 34 L 22 50 L 18 30" stroke="var(--black)" strokeWidth="2.5" strokeLinejoin="round" fill="var(--white)" />
      </g>
    </svg>
  )
}

export function DashedCircle({ className = '' }) {
  return (
    <svg className={`deco dashed-circle ${className}`} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
    </svg>
  )
}
