import { useEffect, useRef, useState } from 'react'

/** Fades content in once it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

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

export function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24 ${className}`}>
      <Reveal>
        <div className="mb-10 sm:mb-14">
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent-500 uppercase">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-mist-100 sm:text-3xl">{title}</h2>
          <div className="mt-5 h-px w-full bg-gradient-to-r from-accent-500/50 via-ink-600 to-transparent" />
        </div>
      </Reveal>
      {children}
    </section>
  )
}

export function Tag({ children }) {
  return (
    <span className="rounded-full border border-ink-600 bg-ink-800/70 px-3 py-1 font-mono text-[11px] text-mist-300">
      {children}
    </span>
  )
}

export function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-xl border border-ink-700 bg-ink-900/60 p-6 transition-colors duration-300 hover:border-ink-600 ${className}`}
    >
      {children}
    </div>
  )
}
