import { profile } from '../data.js'
import { Reveal, Section } from './primitives.jsx'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'LinkedIn', value: 'Raghav Khandelwal', href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'GitHub', value: 'rkraghavkh18', href: profile.github, Icon: GitHubIcon, external: true },
]

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="max-w-2xl text-lg leading-relaxed text-body">
          I'm open to data quality and applied AI roles. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {links.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group flex items-center gap-4 rounded-2xl bg-soft px-5 py-5 transition-colors hover:bg-line"
            >
              <span className="text-muted transition-colors group-hover:text-ink">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{label}</span>
                <span className="mt-0.5 block truncate text-sm font-medium text-ink">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
