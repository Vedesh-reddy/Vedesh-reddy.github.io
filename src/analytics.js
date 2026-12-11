// Microsoft Clarity analytics: page views, recordings, heatmaps and custom events.
// Loads only on the built site when VITE_CLARITY_ID is set, so local development is not tracked.
import { notifyAction, notifyVisit } from './notify.js'

const CLARITY_ID = import.meta.env.VITE_CLARITY_ID

export function initAnalytics() {
  notifyVisit()

  // Any element with data-track="event_name" (and optional data-track-label) reports a click.
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]')
    if (el) track(el.dataset.track, el.dataset.trackLabel)
  }, { capture: true })

  if (!CLARITY_ID || !import.meta.env.PROD || window.clarity) return
  ;(function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) }
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y)
  })(window, document, 'clarity', 'script', CLARITY_ID)
  // Cookieless mode: no tracking cookies (and no third-party cookie warnings). Visits are still
  // counted, recorded and heatmapped; Clarity just can't link one person's separate visits.
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
}

// Record a custom event. `label` is stored as a session tag so you can filter recordings by it.
export function track(event, label) {
  notifyAction(event, label)
  if (typeof window.clarity !== 'function') return
  window.clarity('event', event)
  if (label) window.clarity('set', event, label)
}
