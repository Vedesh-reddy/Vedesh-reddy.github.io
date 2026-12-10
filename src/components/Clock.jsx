import { useEffect, useState } from 'react'

const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true })

// Live local time in India, refreshed every 20 seconds.
export default function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 20000)
    return () => clearInterval(t)
  }, [])
  return <time dateTime={now.toISOString()}>{fmt.format(now)}</time>
}
