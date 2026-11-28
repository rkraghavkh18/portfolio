import { profile } from '../data.js'
import { Reveal, Section } from './primitives.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      <Reveal>
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-mist-300">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
