import { caseStudies } from '../data.js'
import { Card, Reveal, Section, Tag } from './primitives.jsx'

export default function Projects() {
  return (
    <Section id="work" eyebrow="Selected work" title="Case studies">
      <div className="space-y-6">
        {caseStudies.map((study, i) => (
          <Reveal key={study.title} delay={i * 60}>
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-mist-400 uppercase">
                    {study.source}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-mist-100 sm:text-xl">
                    {study.title}
                  </h3>
                </div>
                <span className="rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 font-mono text-[11px] text-accent-400">
                  {study.highlight}
                </span>
              </div>

              {study.flow && <Flow steps={study.flow} />}

              <dl className="mt-6 grid gap-6 md:grid-cols-[1fr_1.4fr_1fr]">
                <Block label="Problem">
                  <p>{study.problem}</p>
                </Block>
                <Block label="Approach">
                  <ul className="space-y-2.5">
                    {study.approach.map((step) => (
                      <li key={step} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-500/70"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </Block>
                <Block label="Result">
                  <p className="text-mist-100">{study.result}</p>
                </Block>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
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

function Block({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-[11px] tracking-[0.14em] text-accent-500 uppercase">{label}</dt>
      <dd className="mt-2.5 text-sm leading-relaxed text-mist-300">{children}</dd>
    </div>
  )
}

/** Pipeline diagram: a row of stages on wide screens, a column on narrow ones. */
function Flow({ steps }) {
  return (
    <ol
      aria-label="Pipeline stages"
      className="mt-6 flex flex-col gap-1.5 rounded-lg border border-ink-700 bg-ink-950/60 p-3 md:flex-row md:items-stretch"
    >
      {steps.map((step, i) => (
        <li key={step.label} className="flex flex-col gap-1.5 md:min-w-0 md:flex-1 md:flex-row md:items-stretch">
          <div className="flex-1 rounded-md border border-ink-600 bg-ink-800/80 px-3 py-2.5 md:min-w-0">
            <span className="block text-xs font-semibold text-mist-100">{step.label}</span>
            <span className="mt-0.5 block text-[11px] leading-snug text-mist-400">{step.note}</span>
          </div>
          {i < steps.length - 1 && (
            <span
              className="flex items-center justify-center text-accent-500/70"
              aria-hidden="true"
            >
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
