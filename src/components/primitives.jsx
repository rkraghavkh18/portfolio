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
    <section id={id} className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {children}
    </section>
  )
}

export function Tag({ children }) {
  return (
    <span className="rounded-full border border-line bg-page px-3 py-1 text-xs text-body">
      {children}
    </span>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`rounded-2xl bg-soft p-5 sm:p-7 ${className}`}>{children}</div>
}
