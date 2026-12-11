// Instant phone alerts via ntfy.sh (free). Subscribe to the topic in the ntfy app to receive them.
// Only runs on the built site when VITE_NTFY_TOPIC is set. Sends no personal data: just where the
// visitor came from, their device type, browser, timezone and the time.
const TOPIC = import.meta.env.VITE_NTFY_TOPIC
const OPT_OUT_KEY = 'vr-no-alerts'
const BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless|pingdom|uptime/i

const store = (kind, key, value) => {
  try {
    const s = window[kind]
    if (value === undefined) return s.getItem(key)
    s.setItem(key, value)
  } catch {
    return null
  }
}

function enabled() {
  if (!TOPIC || !import.meta.env.PROD) return false
  if (navigator.webdriver || BOT_RE.test(navigator.userAgent)) return false
  return store('localStorage', OPT_OUT_KEY) !== '1'
}

function device() {
  const ua = navigator.userAgent
  const os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : 'Other OS'
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser'
  const type = window.matchMedia('(pointer: coarse)').matches ? (Math.min(screen.width, screen.height) >= 700 ? 'Tablet' : 'Phone') : 'Desktop'
  return `${type} · ${os} · ${browser}`
}

function source() {
  const params = new URLSearchParams(location.search)
  const utm = params.get('utm_source') || params.get('ref')
  if (utm) return utm
  try {
    const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''
    if (!host || host === location.hostname) return 'Direct / bookmark'
    if (/linkedin|lnkd/.test(host)) return 'LinkedIn'
    if (/google\./.test(host)) return 'Google'
    if (/github/.test(host)) return 'GitHub'
    if (/t\.co|twitter|x\.com/.test(host)) return 'X / Twitter'
    if (/whatsapp|wa\.me/.test(host)) return 'WhatsApp'
    return host
  } catch {
    return 'Unknown'
  }
}

function send(title, lines, tags, priority = 3) {
  const when = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date())
  const body = [...lines, `Time: ${when} IST`].join('\n')
  // JSON publishing keeps non-ASCII text (like "Résumé") intact.
  fetch('https://ntfy.sh/', {
    method: 'POST',
    body: JSON.stringify({ topic: TOPIC, title, message: body, tags: [tags], priority }),
    keepalive: true,
  }).catch(() => {})
}

// One alert per visitor session.
export function notifyVisit() {
  // Visit the site once with ?me (e.g. vedesh-reddy.github.io/?me) to stop alerts from that browser.
  if (new URLSearchParams(location.search).has('me')) {
    store('localStorage', OPT_OUT_KEY, '1')
    return
  }
  if (!enabled() || store('sessionStorage', 'vr-visit-sent') === '1') return
  store('sessionStorage', 'vr-visit-sent', '1')
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown'
  send('New portfolio visit', [`From: ${source()}`, `Device: ${device()}`, `Timezone: ${tz}`, `Language: ${navigator.language}`], 'eyes')
}

const ACTIONS = {
  resume_open: ['Résumé opened', 'page_facing_up', 4],
  resume_download: ['Résumé downloaded', 'inbox_tray', 4],
  contact_sent: ['Contact form sent. Check your email!', 'email', 5],
  storefront_click: ['Storefront link opened', 'shopping', 3],
  case_study_open: ['Case study opened', 'mag', 3],
}

// Alerts for key actions (called from analytics.track).
export function notifyAction(event, label) {
  const a = ACTIONS[event]
  if (!a || !enabled()) return
  // Avoid repeat alerts for the same action in one session.
  const key = `vr-${event}-${label || ''}`
  if (store('sessionStorage', key) === '1') return
  store('sessionStorage', key, '1')
  send(a[0], [label ? `Detail: ${label}` : null, `From: ${source()}`, `Device: ${device()}`].filter(Boolean), a[1], a[2])
}
