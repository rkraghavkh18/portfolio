import { profile } from '../data.js'
import { Reveal, Section } from './primitives.jsx'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'LinkedIn', value: 'raghav-khandelwal', href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'GitHub', value: 'rkraghavkh18', href: profile.github, Icon: GitHubIcon, external: true },
]

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Say hello" title="Let's work together">
      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-mist-300">
          I'm open to Data Engineering and AI Engineering roles, and happy to talk about pipeline
          architecture, data quality frameworks or agentic workflows. The fastest way to reach me is
          email.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-3">
          {links.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group flex items-center gap-4 bg-ink-900 px-5 py-5 transition-colors hover:bg-ink-800"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-mist-400 transition-colors group-hover:border-accent-500/50 group-hover:text-accent-400">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] tracking-[0.14em] text-mist-400 uppercase">
                  {label}
                </span>
                <span className="mt-1 block truncate text-sm text-mist-100">{value}</span>
              </span>
              <ArrowIcon
                width={16}
                height={16}
                className="ml-auto shrink-0 text-mist-400 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
        >
          Email me
          <ArrowIcon width={16} height={16} />
        </a>
      </Reveal>
    </Section>
  )
}
