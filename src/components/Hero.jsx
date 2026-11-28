import { profile, metrics, coreStack } from '../data.js'
import { IconLink, Reveal, selectCase } from './primitives.jsx'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <section id="top" className="pt-28 pb-4 sm:pt-36 sm:pb-8">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-12">
          <Reveal>
            <h1 className="text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl font-medium text-muted sm:text-2xl">{profile.role}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">{profile.intro}</p>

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
                <IconLink href={profile.linkedin} label="LinkedIn">
                  <LinkedInIcon />
                </IconLink>
                <IconLink href={profile.github} label="GitHub">
                  <GitHubIcon />
                </IconLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <NowPanel />
          </Reveal>
        </div>

        <Reveal delay={140}>
          <ul aria-label="Core stack" className="mt-12 flex flex-wrap gap-2">
            {coreStack.map((tool) => (
              <li key={tool} className="rounded-full bg-soft px-3 py-1 text-xs text-body">
                {tool}
              </li>
            ))}
          </ul>

          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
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

function NowPanel() {
  return (
    <aside aria-label="What I'm doing now" className="rounded-2xl border border-line p-5 sm:p-6">
      <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
        Now
      </p>
      <ul className="mt-4 divide-y divide-line">
        {profile.now.map((item) => (
          <li key={item.label} className="py-3.5 first:pt-0 last:pb-0">
            <p className="text-xs text-muted">{item.label}</p>
            <p className="mt-1 text-sm font-semibold text-ink">{item.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-body">{item.detail}</p>
            {item.caseId && (
              <a
                href={`#case-${item.caseId}`}
                onClick={() => selectCase(item.caseId)}
                className="mt-2 inline-block text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                See the case study
              </a>
            )}
          </li>
        ))}
      </ul>
    </aside>
  )
}
