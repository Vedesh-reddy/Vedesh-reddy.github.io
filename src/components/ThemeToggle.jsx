import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { track } from '../analytics.js'

const current = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

// Switches between light and dark themes and remembers the choice on this device.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(current)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0c0c' : '#ffffff')
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('vr-theme', next) } catch {}
    track('theme_toggle', next)
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Light theme' : 'Dark theme'}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
    </button>
  )
}
