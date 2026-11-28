import { useEffect, useState } from 'react'
import { caseStudies } from '../data.js'
import { BulletList, Reveal, Section, Tag, useInView } from './primitives.jsx'

/**
 * Case study switcher.
 * Wide screens: four tabs across the top, the selected study below.
 * Narrow screens: an accordion, the selected study opens under its header.
 */
export default function Projects() {
  const [activeId, setActiveId] = useState(caseStudies[0].id)
  const active = caseStudies.find((c) => c.id === activeId) ?? caseStudies[0]

  useEffect(() => {
    const fromHash = () => {
      const match = window.location.hash.match(/^#case-(.+)$/)
      if (match && caseStudies.some((c) => c.id === match[1])) setActiveId(match[1])
    }
    const fromEvent = (e) => {
      if (caseStudies.some((c) => c.id === e.detail)) setActiveId(e.detail)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    window.addEventListener('select-case', fromEvent)
    return () => {
      window.removeEventListener('hashchange', fromHash)
      window.removeEventListener('select-case', fromEvent)
    }
  }, [])

  function choose(id, event) {
    setActiveId(id)
    // On narrow screens the previous panel collapses above, so keep the tapped header in view.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      const header = event.currentTarget
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      requestAnimationFrame(() =>
        header.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' }),
      )
    }
  }

  return (
    <Section id="work" title="Work" tone="dark">
      <Reveal>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
          {caseStudies.map((study) => {
            const selected = study.id === active.id
            return (
              <div key={study.id}>
                <button
                  type="button"
                  id={`case-${study.id}`}
                  aria-expanded={selected}
                  aria-controls={`panel-${study.id}`}
                  onClick={(e) => choose(study.id, e)}
                  className={`group flex w-full flex-col rounded-2xl border p-4 text-left transition-colors sm:p-5 lg:h-full ${
                    selected
                      ? 'border-night-text bg-night-text text-ink'
                      : 'border-night-line bg-night-raised text-night-text hover:border-night-muted'
                  }`}
                >
                  <span
                    className={`text-xs font-medium tracking-wide uppercase ${
                      selected ? 'text-muted' : 'text-night-muted'
                    }`}
                  >
                    {study.source}
                  </span>
                  <span className="mt-1.5 text-base font-semibold tracking-tight">{study.short}</span>
                  <span
                    className={`mt-3 text-sm tabular-nums lg:mt-auto lg:pt-3 ${
                      selected ? 'text-body' : 'text-night-body'
                    }`}
                  >
                    {study.highlight}
                  </span>
                </button>

                {/* accordion panel on narrow screens */}
                {selected && (
                  <div className="mt-3 lg:hidden">
                    <Panel study={study} />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* single panel on wide screens */}
        <div className="mt-4 hidden lg:block">
          <Panel study={active} />
        </div>
      </Reveal>
    </Section>
  )
}

function Panel({ study }) {
  return (
    <article id={`panel-${study.id}`} className="rounded-2xl bg-night-raised p-5 sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight text-night-text sm:text-3xl">{study.title}</h3>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-night-body">{study.summary}</p>

      <Flow key={study.id} steps={study.flow} />

      <BulletList items={study.points} tone="dark" className="mt-6 max-w-3xl" />

      {study.result && (
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-night-body">
          <span className="mr-2 font-semibold text-night-text">Result</span>
          {study.result}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {study.stack.map((s) => (
          <Tag key={s} tone="dark">
            {s}
          </Tag>
        ))}
      </div>
    </article>
  )
}

/**
 * Pipeline diagram. One row; scrolls sideways on narrow screens.
 * Stages fade in left to right the first time the diagram is seen.
 */
function Flow({ steps }) {
  const [ref, visible] = useInView({ threshold: 0.3 })
  return (
    <div className="relative mt-6">
      <ol
        ref={ref}
        aria-label="Pipeline stages"
        className={`no-scrollbar flex snap-x snap-mandatory items-stretch gap-1.5 overflow-x-auto rounded-xl border border-night-line bg-night p-3 ${
          visible ? 'flow-visible' : ''
        }`}
      >
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="flow-step flex shrink-0 snap-start items-stretch gap-1.5 md:min-w-0 md:flex-1 md:shrink"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="w-36 rounded-lg bg-night-step px-3 py-2.5 md:w-auto md:min-w-0 md:flex-1">
              <span className="block text-[13px] font-semibold leading-snug text-night-text">
                {step.label}
              </span>
              <span className="mt-1 block text-xs leading-snug text-night-muted">{step.note}</span>
            </div>
            {i < steps.length - 1 && (
              <span className="flex items-center text-night-muted" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-night-muted md:hidden">Swipe to see every stage</p>
    </div>
  )
}
