import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Lenis already honours the page's scroll-padding-top (room for the fixed nav).
const NAV_OFFSET = 0
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

function countUp(el) {
  const target = parseFloat(el.dataset.count)
  const decimals = (el.dataset.count.split('.')[1] || '').length
  const duration = 1600
  const start = performance.now()
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration)
    el.textContent = (target * easeOutExpo(p)).toFixed(decimals)
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/**
 * Page-wide motion:
 * - Lenis inertia smooth scrolling (and smooth anchor links)
 * - [data-reveal] / [data-stagger] scroll-triggered reveals
 * - [data-count] numbers that count up when seen
 * - [data-parallax="speed"] elements drift relative to their parent
 * - scroll progress bar, hide-on-scroll nav, scroll-reactive marquee
 * Everything except the reveals is skipped for prefers-reduced-motion.
 */
export default function useMotion() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stops = []

    // Stagger: give each child an index for its delay and make it a reveal target.
    document.querySelectorAll('[data-stagger]').forEach((parent) => {
      ;[...parent.children].forEach((child, i) => {
        child.style.setProperty('--i', i)
        if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal', parent.dataset.stagger || 'up')
      })
    })

    // Reveals. A clipped "mask" element has no visible area, so it watches its parent instead.
    const watched = new Map()
    const revealIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          ;(watched.get(e.target) || []).forEach((el) => el.classList.add('is-in'))
          revealIO.unobserve(e.target)
        }),
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      const anchor = el.dataset.reveal === 'mask' ? el.parentElement : el
      watched.set(anchor, [...(watched.get(anchor) || []), el])
      revealIO.observe(anchor)
    })
    stops.push(() => revealIO.disconnect())

    if (reduce) return () => stops.forEach((f) => f())

    // Count-up numbers.
    const countIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          countUp(e.target)
          countIO.unobserve(e.target)
        }),
      { threshold: 0.6 }
    )
    document.querySelectorAll('[data-count]').forEach((el) => {
      el.textContent = '0'
      countIO.observe(el)
    })
    stops.push(() => countIO.disconnect())

    // Smooth scrolling.
    const lenis = new Lenis({ duration: 1.2, easing: easeOutExpo, smoothWheel: true, wheelMultiplier: 1 })
    window.__lenis = lenis
    stops.push(() => { lenis.destroy(); delete window.__lenis })

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const target = id === 'home' || id === '' ? 0 : document.getElementById(id)
      if (target === null) return
      e.preventDefault()
      lenis.scrollTo(target, {
        offset: id === 'main' ? 0 : NAV_OFFSET,
        duration: 1.4,
        onComplete: () => {
          const el = target === 0 ? document.getElementById('home') : target
          if (!el) return
          if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
          el.focus({ preventScroll: true })
        },
      })
      history.replaceState(null, '', `#${id}`)
    }
    document.addEventListener('click', onClick)
    stops.push(() => document.removeEventListener('click', onClick))

    const progress = document.querySelector('.progress')
    const totop = document.querySelector('.totop')
    const totopRing = document.querySelector('.totop__ring circle')
    const nav = document.querySelector('.nav')
    const parallax = [...document.querySelectorAll('[data-parallax]')]
    const track = document.querySelector('.marquee__track')
    root.classList.add('motion')
    stops.push(() => root.classList.remove('motion'))

    let marqueeX = 0
    let lastY = 0
    let raf

    const frame = (time) => {
      lenis.raf(time)
      const y = lenis.scroll
      const vh = window.innerHeight

      const p = lenis.limit ? y / lenis.limit : 0
      if (progress) progress.style.transform = `scaleX(${p})`
      if (totop) {
        totop.classList.toggle('is-visible', y > 600)
        totopRing.style.strokeDashoffset = String(1 - p)
      }

      // Hide the nav while scrolling down, bring it back on any upward scroll.
      if (nav && !nav.querySelector('.is-open')) {
        if (y > 400 && y > lastY + 2) nav.classList.add('is-hidden')
        else if (y < lastY - 2 || y < 400) nav.classList.remove('is-hidden')
      }
      lastY = y

      for (const el of parallax) {
        const box = el.parentElement.getBoundingClientRect()
        if (box.bottom < -200 || box.top > vh + 200) continue
        const offset = box.top + box.height / 2 - vh / 2
        el.style.translate = `0 ${(-offset * parseFloat(el.dataset.parallax)).toFixed(1)}px`
      }

      // Marquee drifts on its own and speeds up / reverses with scrolling.
      if (track) {
        const half = track.scrollWidth / 2
        const dir = lenis.direction === -1 ? -1 : 1
        marqueeX -= dir * (0.7 + Math.min(Math.abs(lenis.velocity) * 0.35, 18))
        if (marqueeX <= -half) marqueeX += half
        if (marqueeX > 0) marqueeX -= half
        track.style.transform = `translate3d(${marqueeX}px,0,0)`
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    stops.push(() => cancelAnimationFrame(raf))

    // Magnetic pull on primary buttons (mouse users only).
    if (window.matchMedia('(pointer: fine)').matches) {
      const magnets = [...document.querySelectorAll('.btn--orange, .circle-badge, .work-card__arrow, .service__go')]
      const onMove = (e) => {
        const el = e.currentTarget
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        el.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`
      }
      const onLeave = (e) => { e.currentTarget.style.translate = '' }
      magnets.forEach((m) => { m.classList.add('magnet'); m.addEventListener('mousemove', onMove); m.addEventListener('mouseleave', onLeave) })
      stops.push(() => magnets.forEach((m) => { m.removeEventListener('mousemove', onMove); m.removeEventListener('mouseleave', onLeave) }))
    }

    // Jump to a hash present on first load (e.g. /#projects).
    if (location.hash.length > 1) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) setTimeout(() => lenis.scrollTo(el, { offset: NAV_OFFSET, immediate: true }), 50)
    }

    return () => stops.forEach((f) => f())
  }, [])
}
