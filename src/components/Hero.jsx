import { profile, metrics, coreStack } from '../data.js'
import { Reveal } from './primitives.jsx'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <section id="top" className="pt-28 pb-6 sm:pt-36 sm:pb-10">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Reveal>
          <h1 className="text-5xl font-semibold tracking-tight text-ink sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-muted sm:text-2xl">{profile.role}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">{profile.intro}</p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85"
            >
              Email me
            </a>
            <a
              href={import.meta.env.BASE_URL + profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-soft"
            >
              <DownloadIcon width={16} height={16} />
              Resume
            </a>
            <div className="flex items-center">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="rounded-full p-2.5 text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <LinkedInIcon />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="rounded-full p-2.5 text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <GitHubIcon />
            </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <ul aria-label="Core stack" className="mt-10 flex flex-wrap gap-2">
            {coreStack.map((tool) => (
              <li key={tool} className="rounded-full bg-soft px-3 py-1 text-xs text-body">
                {tool}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-soft px-5 py-5">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight text-ink tabular-nums">
                    {m.value}
                  </span>
                  <span className="mt-1.5 block text-xs leading-snug text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
