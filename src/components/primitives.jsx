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
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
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

export function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <h2 className="mb-8 border-b border-ink-700 pb-4 text-2xl font-bold tracking-tight text-mist-100 sm:text-3xl">
        {title}
      </h2>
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
    <div className={`rounded-xl border border-ink-700 bg-ink-900/60 p-5 sm:p-6 ${className}`}>
      {children}
    </div>
  )
}
