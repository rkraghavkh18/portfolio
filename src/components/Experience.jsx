import { experience } from '../data.js'
import { Reveal, Section } from './primitives.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-10">
        {experience.map((job, i) => (
          <Reveal key={job.company + job.role} delay={i * 60}>
            <article className="border-l border-line-strong pl-5 sm:pl-6">
              <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{job.company}</h3>
                <p className="text-sm text-muted tabular-nums">{job.period}</p>
              </header>
              <p className="mt-1 text-sm text-body">
                <span className="font-medium">{job.role}</span>
                {job.location && <span className="text-muted"> · {job.location}</span>}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-body">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
