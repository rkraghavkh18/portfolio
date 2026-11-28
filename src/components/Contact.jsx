import { useEffect, useRef, useState } from 'react'
import { profile } from '../data.js'
import { Reveal, Section } from './primitives.jsx'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

const profiles = [
  { label: 'LinkedIn', value: 'Raghav Khandelwal', href: profile.linkedin, Icon: LinkedInIcon },
  { label: 'GitHub', value: 'rkraghavkh18', href: profile.github, Icon: GitHubIcon },
]

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="max-w-2xl text-lg leading-relaxed text-body">
          I'm open to data quality and applied AI roles. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex items-center gap-4 rounded-2xl bg-soft px-5 py-5">
            <span className="text-muted">
              <MailIcon />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-muted">Email</span>
              <a
                href={`mailto:${profile.email}`}
                className="mt-0.5 block truncate text-sm font-medium text-ink underline decoration-transparent underline-offset-4 transition-colors hover:decoration-ink"
              >
                {profile.email}
              </a>
            </span>
            <CopyButton text={profile.email} />
          </div>

          {profiles.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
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

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for browsers without the async clipboard API
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'absolute'
      area.style.left = '-9999px'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 rounded-full border border-line-strong bg-page px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-line"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </>
  )
}
