import { profile, metrics, coreStack } from '../data.js'
import { Reveal } from './primitives.jsx'
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent-600/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-900/80 px-3 py-1.5 font-mono text-[11px] text-mist-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            Open to Data &amp; AI Engineering roles
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-mist-100 sm:text-6xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-3 font-mono text-base text-accent-400 sm:text-lg">{profile.role}</p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist-300 sm:text-lg">
            {profile.tagline} Three years across Finance, Supply Chain and Oil &amp; Gas — moving
            ~100&nbsp;GB a cycle on Databricks and Spark while holding a 99.7% data quality SLA.
          </p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
            >
              Get in touch
              <ArrowIcon width={16} height={16} />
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
            <div className="flex items-center gap-1 sm:ml-2">
              <IconLink href={`mailto:${profile.email}`} label="Email">
                <MailIcon />
              </IconLink>
              <IconLink href={profile.linkedin} label="LinkedIn" external>
                <LinkedInIcon />
              </IconLink>
              <IconLink href={profile.github} label="GitHub" external>
                <GitHubIcon />
              </IconLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={300}>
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
        </Reveal>

        <Reveal delay={340}>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="bg-ink-900 px-5 py-6">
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

function IconLink({ href, label, external, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="rounded-lg p-2.5 text-mist-400 transition-colors hover:bg-ink-800 hover:text-accent-400"
    >
      {children}
    </a>
  )
}
