// Microsoft Clarity analytics: page views, recordings, heatmaps and custom events.
// Loads only on the built site when VITE_CLARITY_ID is set, so local development is not tracked.
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID

export function initAnalytics() {
  if (!CLARITY_ID || !import.meta.env.PROD || window.clarity) return
  ;(function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) }
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y)
  })(window, document, 'clarity', 'script', CLARITY_ID)

  // Any element with data-track="event_name" (and optional data-track-label) reports a click.
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]')
    if (!el) return
    track(el.dataset.track, el.dataset.trackLabel)
  }, { capture: true })
}

// Record a custom event. `label` is stored as a session tag so you can filter recordings by it.
export function track(event, label) {
  if (typeof window.clarity !== 'function') return
  window.clarity('event', event)
  if (label) window.clarity('set', event, label)
}
