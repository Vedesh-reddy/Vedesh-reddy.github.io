// Renders "60+" as a number that counts up (see motion.js) plus its suffix.
export default function Count({ value }) {
  const m = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!m) return value
  return (
    <>
      <span data-count={m[1]} aria-hidden="true">{m[1]}</span>
      <span className="sr-only">{m[1]}</span>
      {m[2]}
    </>
  )
}
