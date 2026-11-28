import { profile } from '../data.js'
import { Card, Reveal, Section } from './primitives.jsx'

const focus = [
  {
    title: 'Pipelines at scale',
    body: 'ETL/ELT on Databricks, PySpark and Delta Lake — partition pruning, broadcast joins and caching applied where they actually move the runtime.',
  },
  {
    title: 'Data quality as a system',
    body: 'dbt and Great Expectations wired into the pipeline: schema validation, reconciliation, uniqueness and audit checks against a measurable SLA.',
  },
  {
    title: 'Orchestration you can trust',
    body: 'Airflow DAGs over batch and Kafka streaming ingestion, with dependency management, monitoring and automatic failure recovery.',
  },
  {
    title: 'AI where it earns its place',
    body: 'Agentic workflows for data profiling, quality-rule analysis and root-cause investigation — automation that shortens the path to an answer.',
  },
]

export default function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-sm leading-relaxed text-mist-300 sm:text-base">
            <p>{profile.summary}</p>
            <p>
              Most of my work sits where reliability matters more than novelty: enterprise Finance
              and Supply Chain data, where a silently wrong number is worse than a late one. That
              shapes how I build — validation first, orchestration that recovers on its own, and
              performance work backed by measurements rather than guesses.
            </p>
            <p className="font-mono text-xs text-mist-400">{profile.location}</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid gap-3">
            {focus.map((f) => (
              <Card key={f.title} className="p-5">
                <h3 className="text-sm font-semibold text-mist-100">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{f.body}</p>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
