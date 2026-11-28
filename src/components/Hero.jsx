import { profile, metrics, coreStack } from '../data.js'
import { Reveal } from './primitives.jsx'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Reveal>
          <h1 className="text-4xl font-extrabold tracking-tight text-mist-100 sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-base text-accent-400 sm:text-lg">{profile.role}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist-300 sm:text-lg">
            {profile.intro}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
            >
              Email me
            </a>
            <a
              href={import.meta.env.BASE_URL + profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-ink-600 px-5 py-2.5 text-sm font-semibold text-mist-100 transition-colors hover:border-accent-500/60 hover:text-accent-400"
            >
              <DownloadIcon width={16} height={16} />
              Resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="rounded-lg p-2.5 text-mist-400 transition-colors hover:bg-ink-800 hover:text-accent-400"
            >
              <LinkedInIcon />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="rounded-lg p-2.5 text-mist-400 transition-colors hover:bg-ink-800 hover:text-accent-400"
            >
              <GitHubIcon />
            </a>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <ul aria-label="Core stack" className="mt-10 flex flex-wrap gap-2">
            {coreStack.map((tool) => (
              <li
                key={tool}
                className="rounded-md border border-ink-600 bg-ink-900/80 px-2.5 py-1 font-mono text-xs text-mist-300"
              >
                {tool}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="bg-ink-900 px-5 py-5">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-semibold text-accent-400 sm:text-3xl">
                    {m.value}
                  </span>
                  <span className="mt-2 block text-xs leading-snug text-mist-400">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
