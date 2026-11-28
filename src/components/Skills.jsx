import { skills } from '../data.js'
import { Card, Reveal, Section } from './primitives.jsx'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Technical skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.group} delay={(i % 2) * 60}>
            <Card className="h-full">
              <h3 className="font-mono text-xs tracking-[0.14em] text-accent-500 uppercase">
                {group.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-ink-700 bg-ink-800/60 px-2.5 py-1.5 text-xs text-mist-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
