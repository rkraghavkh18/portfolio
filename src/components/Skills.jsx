import { awards, education, skills } from '../data.js'
import { Reveal, Section } from './primitives.jsx'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <Reveal>
        <dl className="divide-y divide-line rounded-2xl bg-soft">
          {skills.map((group) => (
            <div key={group.group} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:px-7">
              <dt className="text-sm font-semibold text-ink">{group.group}</dt>
              <dd className="text-sm leading-relaxed text-body">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">Awards</h3>
            <ul className="mt-4 space-y-4">
              {awards.map((award) => (
                <li key={award.title}>
                  <p className="text-sm font-semibold text-ink">{award.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{award.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">Education</h3>
            <p className="mt-4 text-sm font-semibold text-ink">{education.school}</p>
            <p className="mt-1 text-sm leading-relaxed text-body">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">
              {education.period} · {education.detail}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
