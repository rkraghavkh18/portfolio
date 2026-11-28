import { useEffect, useRef, useState } from 'react'

/** True once the element has scrolled into view (stays true). */
export function useInView(options = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setInView(true)
        observer.disconnect()
      }
    }, options)
    observer.observe(node)
    return () => observer.disconnect()
    // options are static per call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return [ref, inView]
}

/** Fades content in once it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/** Page section. tone="dark" renders a full-width near-black band. */
export function Section({ id, title, tone = 'light', children }) {
  const dark = tone === 'dark'
  return (
    <section id={id} className={dark ? 'bg-night text-night-text' : ''}>
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <h2
          className={`mb-10 text-3xl font-semibold tracking-tight sm:text-5xl ${
            dark ? 'text-night-text' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

export function Tag({ children, tone = 'light' }) {
  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs ${
        tone === 'dark' ? 'border-night-line text-night-body' : 'border-line bg-page text-body'
      }`}
    >
      {children}
    </span>
  )
}

export function BulletList({ items, tone = 'light', className = '' }) {
  const dark = tone === 'dark'
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex gap-3 text-sm leading-relaxed ${dark ? 'text-night-body' : 'text-body'}`}
        >
          <span
            className={`mt-2 h-1 w-1 shrink-0 rounded-full ${dark ? 'bg-night-muted' : 'bg-faint'}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="rounded-full p-2.5 text-muted transition-colors hover:bg-soft hover:text-ink"
    >
      {children}
    </a>
  )
}

/** Ask the Work section to open a case study (used by links elsewhere on the page). */
export function selectCase(id) {
  window.dispatchEvent(new CustomEvent('select-case', { detail: id }))
}
