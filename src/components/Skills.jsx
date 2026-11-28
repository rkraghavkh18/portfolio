import { awards, education, skills } from '../data.js'
import { Reveal, Section } from './primitives.jsx'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <Reveal>
        <dl className="divide-y divide-ink-700 rounded-xl border border-ink-700 bg-ink-900/60">
          {skills.map((group) => (
            <div key={group.group} className="grid gap-2 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-sm font-semibold text-mist-100">{group.group}</dt>
              <dd className="text-sm leading-relaxed text-mist-300">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-mist-100">Awards</h3>
            <ul className="mt-4 space-y-4">
              {awards.map((award) => (
                <li key={award.title}>
                  <p className="text-sm font-semibold text-mist-100">{award.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist-400">{award.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-mist-100">Education</h3>
            <p className="mt-4 text-sm font-semibold text-mist-100">{education.school}</p>
            <p className="mt-1 text-sm leading-relaxed text-mist-300">{education.degree}</p>
            <p className="mt-1 text-sm text-mist-400">
              {education.period} · {education.detail}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
