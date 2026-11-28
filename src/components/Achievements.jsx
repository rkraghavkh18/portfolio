import { achievements, education } from '../data.js'
import { Card, Reveal, Section } from './primitives.jsx'

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="Beyond the pipelines" title="Achievements & education">
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 60}>
            <Card className="h-full">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base font-semibold text-mist-100">{item.title}</h3>
                <span className="shrink-0 font-mono text-[11px] text-mist-400">{item.meta}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist-400">{item.body}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <Card className="mt-6 border-accent-500/20 bg-gradient-to-br from-ink-900 to-ink-900/40">
          <p className="font-mono text-xs tracking-[0.14em] text-accent-500 uppercase">Education</p>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-base font-semibold text-mist-100">{education.school}</h3>
            <span className="font-mono text-xs text-mist-400">{education.period}</span>
          </div>
          <p className="mt-2 text-sm text-mist-300">{education.degree}</p>
          <p className="mt-1 text-sm text-mist-400">
            {education.detail} · {education.location}
          </p>
        </Card>
      </Reveal>
    </Section>
  )
}
