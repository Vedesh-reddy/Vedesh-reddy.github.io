import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { highlights, profile } from '../data.js'
import Icon from './Icon.jsx'
import { PaperPlane } from './Deco.jsx'
const HCaptcha = lazy(() => import('@hcaptcha/react-hcaptcha'))
import { track } from '../analytics.js'

// Messages are delivered by Web3Forms (free) when VITE_WEB3FORMS_KEY is set in .env.
// Without a key, the form falls back to opening the visitor's email app with everything filled in.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
// Web3Forms' shared hCaptcha site key for free plans (public by design). Enable hCaptcha on the form in the Web3Forms dashboard.
const HCAPTCHA_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2'

const TOPICS = ['Full-time role', 'SFCC project', 'Freelance / contract', 'Just saying hi']
const MAX = 1000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const DOMAIN_FIXES = {
  'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmaill.com': 'gmail.com',
  'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outloo.com': 'outlook.com', 'iclod.com': 'icloud.com',
}

function suggestFor(email) {
  const [user, domain] = email.trim().toLowerCase().split('@')
  return user && domain && DOMAIN_FIXES[domain] ? `${user}@${DOMAIN_FIXES[domain]}` : ''
}

export default function Cta() {
  const [step, setStep] = useState('email') // email | details | sending | sent | error
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [topic, setTopic] = useState(TOPICS[0])
  const [message, setMessage] = useState('')
  const [bot, setBot] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [token, setToken] = useState('')
  const nameRef = useRef(null)
  const captchaRef = useRef(null)
  const suggestion = suggestFor(email)
  const open = step !== 'email'

  useEffect(() => {
    if (step === 'details') nameRef.current?.focus({ preventScroll: true })
  }, [step])

  const next = (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Enter a valid email address, like name@company.com.')
      return
    }
    setError('')
    setStep('details')
    track('contact_started')
  }

  const mailtoHref = () => {
    const subject = `${topic}: message from ${name || email}`
    const body = `${message}\n\n${name}\n${email}`
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const send = async (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) {
      setError('Add your name and a short message so I know how to help.')
      return
    }
    if (bot) return // spam bot filled the hidden field
    if (ACCESS_KEY && !token) {
      setError('Tick the “I am human” check above the send button, then send again.')
      return
    }
    setError('')

    if (!ACCESS_KEY) {
      window.location.href = mailtoHref()
      setStep('sent')
      return
    }

    setStep('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio: ${topic} from ${name}`,
          from_name: 'Vedesh Reddy portfolio',
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          botcheck: '',
          'h-captcha-response': token,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false) throw new Error(data.message || 'Request failed')
      setStep('sent')
      track('contact_sent', topic)
    } catch {
      setStep('error')
      track('contact_failed')
    } finally {
      // Each captcha token works once, so always ask for a fresh one.
      captchaRef.current?.resetCaptcha()
      setToken('')
    }
  }

  const reset = () => {
    setStep('email')
    setName('')
    setMessage('')
    setTopic(TOPICS[0])
    setError('')
    setToken('')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const t = document.createElement('textarea')
      t.value = profile.email
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    track('email_copy')
    setTimeout(() => setCopied(false), 2000)
  }

  const firstName = name.trim().split(/\s+/)[0]

  return (
    <section className="cta" id="contact" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <span className="cta__plane" data-reveal><PaperPlane /></span>
        <h2 id="cta-title" className="cta__title" data-reveal="mask">
          Have an Awesome Project Idea?<br />
          <span className="accent">Let’s Discuss</span>
        </h2>

        <div data-reveal>
        <div className={`cta__box${open ? ' is-open' : ''}`} data-clarity-mask="true">
          {step !== 'sent' && (
            <form className="cta__form" onSubmit={next} noValidate>
              <span className="cta__mail" aria-hidden="true"><Icon name="mail" size={22} /></span>
              <label htmlFor="cta-email" className="sr-only">Your email address</label>
              <input
                id="cta-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (step === 'email') setError('') }}
                aria-invalid={(!!error && step === 'email') || undefined}
                aria-describedby="cta-msg"
                readOnly={open}
              />
              {open ? (
                <button type="button" className="cta__edit" onClick={() => setStep('email')}>Edit</button>
              ) : (
                <button type="submit" className="btn btn--orange">Let’s talk <Icon name="arrowRight" size={18} /></button>
              )}
            </form>
          )}

          {suggestion && step === 'email' && (
            <p className="cta__suggest">
              Did you mean{' '}
              <button type="button" onClick={() => { setEmail(suggestion); setError('') }}>{suggestion}</button>?
            </p>
          )}

          <div className="cta__panel" aria-hidden={!open}>
            <div className="cta__panel-inner">
              {(step === 'details' || step === 'sending' || step === 'error') && (
                <form className="cta__details" onSubmit={send} noValidate>
                  <fieldset className="cta__topics">
                    <legend>What can I help with?</legend>
                    <div>
                      {TOPICS.map((t) => (
                        <label key={t} className={topic === t ? 'is-on' : undefined}>
                          <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
                          {t}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className="cta__field">
                    <span>Your name</span>
                    <input ref={nameRef} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </label>

                  <label className="cta__field">
                    <span>Message <em>{message.length}/{MAX}</em></span>
                    <textarea
                      name="message"
                      rows="5"
                      maxLength={MAX}
                      data-lenis-prevent
                      placeholder="A few lines about the project, role or idea."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>

                  <input className="cta__trap" type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={bot} onChange={(e) => setBot(e.target.value)} aria-hidden="true" />

                  {ACCESS_KEY && (
                    <div className="cta__captcha">
                      <Suspense fallback={<p className="cta__captcha-wait">Loading the human check…</p>}>
                      <HCaptcha
                        ref={captchaRef}
                        sitekey={HCAPTCHA_SITEKEY}
                        reCaptchaCompat={false}
                        onVerify={(t) => { setToken(t); setError('') }}
                        onExpire={() => setToken('')}
                        onError={() => setToken('')}
                      />
                      </Suspense>
                    </div>
                  )}

                  {step === 'error' && (
                    <p className="cta__fail" role="alert">
                      Your message didn’t send. Check your connection and try again, or <a href={mailtoHref()}>email it instead</a>.
                    </p>
                  )}

                  <div className="cta__actions">
                    <button type="submit" className="btn btn--orange" disabled={step === 'sending'}>
                      {step === 'sending' ? <><span className="cta__spinner" aria-hidden="true" /> Sending…</> : step === 'error' ? 'Try again' : 'Send message'}
                    </button>
                    <button type="button" className="btn btn--outline" onClick={reset}>Cancel</button>
                  </div>
                </form>
              )}

              {step === 'sent' && (
                <div className="cta__done" role="status">
                  <span className="cta__done-icon" aria-hidden="true"><Icon name="verified" size={34} /></span>
                  <p className="cta__done-title">{ACCESS_KEY ? 'Message sent' : 'Your email app is open'}</p>
                  <p>
                    {ACCESS_KEY
                      ? `Thanks${firstName ? `, ${firstName}` : ''}. I’ll reply to ${email} within a day.`
                      : 'Your message is filled in there. Press send and I’ll reply within a day.'}
                  </p>
                  <button type="button" className="btn btn--outline" onClick={reset}>Send another</button>
                </div>
              )}
            </div>
          </div>

          <p id="cta-msg" className="cta__msg is-error" aria-live="polite">{error}</p>
        </div>
        </div>

        <div className="cta__direct">
          <span>Prefer email?</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.linkedin && (
            <a className="cta__copy" href={profile.linkedin} target="_blank" rel="noreferrer" data-track="linkedin_click" data-track-label="contact">
              <Icon name="linkedin" size={14} /> LinkedIn
            </a>
          )}
          <button type="button" className="cta__copy" onClick={copyEmail} aria-live="polite">
            <Icon name={copied ? 'verified' : 'file'} size={16} /> {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <ul className="cta__facts" data-stagger="up">
          {highlights.map((h) => (
            <li key={h.text}><Icon name={h.icon} size={20} />{h.text}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
