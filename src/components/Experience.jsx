import { experience } from '../data.js'
import { Reveal, Section, Tag } from './primitives.jsx'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Professional experience">
      <div className="relative">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-500/50 via-ink-600 to-transparent sm:left-[9px]"
          aria-hidden="true"
        />
        <div className="space-y-12">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 80}>
              <article className="relative pl-8 sm:pl-10">
                <span
                  className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:h-5 sm:w-5 ${
                    job.current
                      ? 'border-accent-500 bg-accent-500/20'
                      : 'border-ink-600 bg-ink-800'
                  }`}
                  aria-hidden="true"
                >
                  {job.current && <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />}
                </span>

                <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-mist-100 sm:text-xl">{job.company}</h3>
                  <p className="font-mono text-xs text-mist-400">{job.period}</p>
                </header>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-accent-400">
                  {job.role}
                  <span className="text-mist-400">· {job.location}</span>
                </p>

                <ul className="mt-5 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-mist-300">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-500/70" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
