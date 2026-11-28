import { skills } from '../data.js'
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
    </Section>
  )
}
