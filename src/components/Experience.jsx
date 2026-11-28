import { experience } from '../data.js'
import { BulletList, Reveal, Section, selectCase } from './primitives.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {experience.map((job, i) => (
          <li key={job.company}>
            <Reveal delay={i * 60} className="grid gap-x-10 md:grid-cols-[11rem_1fr]">
              {/* dates column on wide screens */}
              <div className="hidden pt-1 md:block">
                <p className="text-sm font-medium text-ink tabular-nums">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>

              <div className="relative border-l border-line-strong pl-6">
                <span
                  className={`absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full ring-4 ring-page ${
                    job.current ? 'bg-ink' : 'bg-line-strong'
                  }`}
                  aria-hidden="true"
                />
                <p className="mb-2 text-sm text-muted tabular-nums md:hidden">
                  {job.period} · {job.location}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{job.company}</h3>
                  {job.current && (
                    <span className="rounded-full bg-soft px-2.5 py-0.5 text-xs font-medium text-body">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-body">{job.role}</p>

                <BulletList items={job.points} className="mt-4" />

                {job.alongside && <Alongside item={job.alongside} />}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Alongside({ item }) {
  return (
    <div className="mt-6 rounded-2xl bg-soft p-4 sm:p-5">
      <p className="text-xs font-medium tracking-wide text-muted uppercase">{item.label}</p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-semibold text-ink">{item.title}</p>
        <p className="text-sm text-muted tabular-nums">{item.period}</p>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-body">{item.text}</p>
      <a
        href={`#case-${item.caseId}`}
        onClick={() => selectCase(item.caseId)}
        className="mt-2 inline-block text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
      >
        See the case study
      </a>
    </div>
  )
}
