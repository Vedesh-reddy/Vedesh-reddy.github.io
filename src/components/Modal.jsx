import { useEffect, useRef } from 'react'

// Shared dialog shell: locks page scroll, traps keyboard focus, closes on Escape or backdrop click,
// and returns focus to where it was when closed.
export default function Modal({ open, onClose, labelledBy, className = '', children }) {
  const panel = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    const lenis = window.__lenis
    lenis?.stop()
    document.documentElement.classList.add('modal-open')
    panel.current?.querySelector('[data-autofocus]')?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const items = [...panel.current.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.documentElement.classList.remove('modal-open')
      lastFocus.current?.focus?.({ preventScroll: true })
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className={`modal ${className}`} role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel" ref={panel}>{children}</div>
    </div>
  )
}
