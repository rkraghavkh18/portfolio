import { experience } from '../data.js'
import { Reveal, Section } from './primitives.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-10">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 60}>
            <article className="border-l border-ink-600 pl-5 sm:pl-6">
              <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold text-mist-100">{job.company}</h3>
                <p className="font-mono text-xs text-mist-400">{job.period}</p>
              </header>
              <p className="mt-1 text-sm text-accent-400">
                {job.role}
                <span className="text-mist-400"> · {job.location}</span>
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-mist-300">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-500/70"
                      aria-hidden="true"
                    />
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
