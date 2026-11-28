import { awards, education } from '../data.js'
import { Reveal, Section } from './primitives.jsx'

export default function Background() {
  return (
    <Section id="background" title="Background">
      <Reveal>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="text-xs font-medium tracking-wide text-muted uppercase">Education</h3>
            <p className="mt-4 text-lg font-semibold tracking-tight text-ink">{education.school}</p>
            <p className="mt-1 text-sm leading-relaxed text-body">{education.degree}</p>
            <p className="mt-1 text-sm text-muted tabular-nums">
              {education.period} · {education.detail}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-medium tracking-wide text-muted uppercase">Awards and leadership</h3>
            <ul className="mt-4 space-y-5">
              {awards.map((award) => (
                <li key={award.title}>
                  <p className="text-sm font-semibold text-ink">{award.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-body">{award.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
