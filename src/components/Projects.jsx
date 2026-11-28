import { caseStudies } from '../data.js'
import { Card, Reveal, Section, Tag } from './primitives.jsx'

export default function Projects() {
  return (
    <Section id="work" title="Work">
      <div className="space-y-5">
        {caseStudies.map((study, i) => (
          <Reveal key={study.title} delay={i * 60}>
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted uppercase">{study.source}</p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {study.title}
                  </h3>
                </div>
                <span className="rounded-full border border-line-strong bg-page px-3 py-1 text-xs font-medium text-ink">
                  {study.highlight}
                </span>
              </div>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">{study.summary}</p>

              <Flow steps={study.flow} />

              <ul className="mt-5 max-w-3xl space-y-2.5">
                {study.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-body">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {study.result && (
                <p className="mt-5 text-sm leading-relaxed text-body">
                  <span className="mr-2 font-semibold text-ink">Result</span>
                  {study.result}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {study.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/** Pipeline diagram: a row of stages on wide screens, a column on narrow ones. */
function Flow({ steps }) {
  return (
    <ol
      aria-label="Pipeline stages"
      className="mt-5 flex flex-col gap-1.5 rounded-xl border border-line bg-page p-3 md:flex-row md:items-stretch"
    >
      {steps.map((step, i) => (
        <li
          key={step.label}
          className="flex flex-col gap-1.5 md:min-w-0 md:flex-1 md:flex-row md:items-stretch"
        >
          <div className="flex-1 rounded-lg bg-soft px-3 py-2.5 md:min-w-0">
            <span className="block text-xs font-semibold text-ink">{step.label}</span>
            <span className="mt-0.5 block text-[11px] leading-snug text-muted">{step.note}</span>
          </div>
          {i < steps.length - 1 && (
            <span className="flex items-center justify-center text-faint" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rotate-90 md:rotate-0"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
