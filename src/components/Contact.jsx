import { profile } from '../data.js'
import { Reveal, Section } from './primitives.jsx'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'LinkedIn', value: 'raghav-khandelwal', href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'GitHub', value: 'rkraghavkh18', href: profile.github, Icon: GitHubIcon, external: true },
]

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-mist-300">
          I'm open to data quality and applied AI roles. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-3">
          {links.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group flex items-center gap-4 bg-ink-900 px-5 py-5 transition-colors hover:bg-ink-800"
            >
              <span className="text-mist-400 transition-colors group-hover:text-accent-400">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-mist-400">{label}</span>
                <span className="mt-0.5 block truncate text-sm text-mist-100">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
