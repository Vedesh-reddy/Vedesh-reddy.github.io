import { logos } from '../logos.js'

// Renders a third-party brand logo from logos.js.
export default function BrandLogo({ name, size = 28, color, className }) {
  const l = logos[name]
  if (!l) return null
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={l.title} fill={color || `#${l.hex}`}>
      <path d={l.path} />
    </svg>
  )
}
