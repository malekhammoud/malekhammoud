import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'
import {
  awards,
  education,
  experience,
  links,
  profile,
  projects,
  securityResearch,
  skills,
  teams,
} from '@/lib/resume'

export const metadata = pageMetadata({
  title: 'Résumé',
  description:
    'Résumé of Malek Hammoud, first-year Honours CS (Co-op) at McMaster: experience, projects, security research, awards, skills, and a PDF copy.',
  path: '/resume',
})

const stats = [
  { value: 2000, suffix: '+', label: 'IsMyTripSafe monthly users (Oct 2026)' },
  { value: 1300, suffix: '+', label: 'Flow Arch downloads' },
  { value: 3, suffix: '', label: 'Hackathon awards' },
  { value: 1, suffix: 'st', label: 'Hack the North 2026, Dominion Dynamics track' },
]

function SectionTitle({ index, children }) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <span aria-hidden="true" className="font-mono text-xs text-accent">
        {index}
      </span>
      <h2 className="font-display text-2xl font-semibold">{children}</h2>
      <span
        aria-hidden="true"
        className="h-px flex-1 translate-y-[-4px] bg-rule"
      />
    </div>
  )
}

function Bullets({ notes }) {
  if (!notes?.length) return null

  return (
    <ul className="mt-3 space-y-1.5">
      {notes.map((note) => (
        <li key={note} className="flex gap-2.5 text-sm leading-relaxed">
          <span
            aria-hidden="true"
            className="mt-[7px] block h-1.5 w-1.5 shrink-0 rounded-full bg-rule"
          />
          <span className="min-w-0">{note}</span>
        </li>
      ))}
    </ul>
  )
}

function Entry({ dates, location, children }) {
  return (
    <li className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <div className="sm:pt-0.5">
        <p className="font-mono text-xs text-mute">{dates}</p>
        {location && (
          <p className="mt-1 font-mono text-2xs uppercase text-accent">
            {location}
          </p>
        )}
      </div>
      <div className="relative border-l border-rule pl-6 sm:pl-8">
        <span
          aria-hidden="true"
          className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-surface transition-colors duration-300 group-hover:bg-accent"
        />
        {children}
      </div>
    </li>
  )
}

function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={clsx(
        'group flex h-full flex-col rounded border border-rule bg-panel/40 p-6 transition-colors duration-300 hover:border-accent/60 sm:p-7',
        featured && 'sm:p-8',
      )}
    >
      <div>
        {project.accolade && (
          <p className="font-mono text-2xs text-accent">{project.accolade}</p>
        )}
        <h3
          className={clsx(
            'mt-1.5 font-display font-semibold',
            featured ? 'text-2xl' : 'text-xl',
          )}
        >
          {project.name}
        </h3>
      </div>

      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 font-mono text-xs text-mute">
        <span>{project.role}</span>
        <span aria-hidden="true" className="text-rule">/</span>
        <a
          href={project.href}
          target={project.href.startsWith('http') ? '_blank' : '_self'}
          rel="noopener noreferrer"
          className="text-accent underline decoration-rule underline-offset-4 transition hover:decoration-accent print-url"
        >
          {project.hrefLabel}
        </a>
        <span aria-hidden="true" className="text-mute">
          /
        </span>
        <span className="uppercase">
          {project.end ? `${project.start} – ${project.end}` : project.start}
        </span>
      </p>

      {project.stack && (
        <p className="mt-1.5 font-mono text-xs leading-relaxed text-mute">
          {project.stack}
        </p>
      )}

      <Bullets notes={project.notes} />
    </article>
  )
}

export default function Resume() {
  const contactLinks = links.filter((link) => !link.primary)
  const projectGroups = [...new Set(projects.map((project) => project.group))]

  return (
    <Container>
      <header className="py-12 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="animate-rise text-xs text-mute">
            <span className="text-ink">$</span> cat résumé.txt
          </p>
          <Button
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="no-print animate-rise shrink-0"
          >
            Download PDF
          </Button>
        </div>
        <h1
          className="animate-rise mt-6 font-display text-5xl font-bold sm:text-6xl"
          style={{ animationDelay: '60ms' }}
        >
          {siteConfig.name}.
        </h1>
        <p
          className="animate-rise mt-5 max-w-[62ch] text-lg leading-relaxed text-mute"
          style={{ animationDelay: '120ms' }}
        >
          {profile}
        </p>
        <p
          className="animate-rise mt-4 font-display text-sm font-semibold text-field"
          style={{ animationDelay: '150ms' }}
        >
          Looking for a software engineering internship for Summer 2027.
        </p>
        <div
          className="animate-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs"
          style={{ animationDelay: '180ms' }}
        >
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-accent underline decoration-rule underline-offset-4 transition hover:decoration-accent print-url"
          >
            {siteConfig.email}
          </a>
          {contactLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mute underline decoration-rule underline-offset-4 transition hover:text-ink hover:decoration-accent print-url"
            >
              {link.label}
            </a>
          ))}
        </div>
      </header>

      <div className="border-y border-rule">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 py-8 sm:grid-cols-4 sm:py-10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-[0.8rem] font-semibold leading-snug text-mute">
                {stat.label}
              </dt>
              <dd className="mt-3 font-display text-4xl font-bold sm:text-5xl">
                {stat.value.toLocaleString('en-US')}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="py-12 sm:py-16">
        <SectionTitle index="01">Education</SectionTitle>
        <ul className="group grid gap-8">
          {education.map((item) => (
            <Entry
              key={item.school}
              dates={`${item.start} – ${item.end}`}
              location={item.location}
            >
              <h3 className="font-display text-xl font-semibold">
                {item.school}
              </h3>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.08em] text-mute">
                {item.programme}
              </p>
              <Bullets notes={item.notes} />
            </Entry>
          ))}
        </ul>
      </section>

      <section className="py-12 sm:py-16">
        <SectionTitle index="02">Experience</SectionTitle>
        <ul className="group grid gap-10">
          {experience.map((role) => (
            <Entry
              key={role.company}
              dates={role.dates || `${role.start} – ${role.end}`}
              location={role.location}
            >
              <h3 className="font-display text-xl font-semibold">
                {role.title}
              </h3>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.08em] text-mute">
                <span className="font-bold text-ink">{role.company}</span>
              </p>
              <Bullets notes={role.notes} />
            </Entry>
          ))}
        </ul>
      </section>

      <section className="py-12 sm:py-16">
        <SectionTitle index="03">Technical projects</SectionTitle>

        {projectGroups.map((group) => {
          const groupProjects = projects.filter(
            (project) => project.group === group,
          )
          // An odd group reads better with its first project as a full-width
          // lead; an even group fills two neat rows.
          const featureFirst = groupProjects.length % 2 === 1

          return (
            <div key={group} className="mt-9 first:mt-0">
              <h3 className="font-display text-xs font-semibold text-field">
                {group}
              </h3>
              <ul className="mt-3 grid gap-4 lg:grid-cols-2">
                {groupProjects.map((project, i) => (
                  <li
                    key={project.name}
                    className={
                      featureFirst && i === 0 ? 'lg:col-span-2' : undefined
                    }
                  >
                    <ProjectCard
                      project={project}
                      featured={featureFirst && i === 0}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </section>

      <section className="py-12 sm:py-16">
        <SectionTitle index="04">Security research</SectionTitle>
        <ul className="grid gap-4 md:grid-cols-2">
          {securityResearch.map((item) => (
            <li
              key={item}
              className="rounded border border-rule bg-panel/40 p-5 text-sm leading-relaxed"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-12 sm:py-16">
        <SectionTitle index="05">Teams &amp; leadership</SectionTitle>
        <ul className="group grid gap-8">
          {teams.map((team) => (
            <Entry
              key={team.org}
              dates={`${team.start} – ${team.end}`}
              location={team.location}
            >
              <h3 className="font-display text-xl font-semibold">
                {team.role}
              </h3>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.08em] text-mute">
                <span className="font-bold text-ink">{team.org}</span>
              </p>
              <Bullets notes={team.notes} />
            </Entry>
          ))}
        </ul>
      </section>

      <section className="py-12 sm:py-16">
        <SectionTitle index="06">Honours &amp; awards</SectionTitle>
        <div className="grid gap-8 md:grid-cols-2 md:gap-x-8">
          {awards.map((group) => (
            <div key={group.label}>
              <h3 className="font-display text-xs font-semibold text-field">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] block h-1.5 w-1.5 shrink-0 rounded-full bg-rule"
                    />
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <SectionTitle index="07">Technical skills</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((group, i) => (
            <div
              key={group.label}
              className={clsx(
                'h-full rounded border border-rule bg-panel/40 p-5 transition-colors duration-300 hover:border-accent/60',
                i === skills.length - 1 && 'sm:col-span-2',
              )}
            >
              <h3 className="font-display text-xs font-semibold text-field">
                {group.label}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-mute transition-colors duration-300 hover:border-accent/60 hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="no-print pb-16 pt-4 sm:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded border border-rule bg-panel/40 p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-semibold">
              Want it as a PDF?
            </h2>
          </div>
          <Button
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="shrink-0"
          >
            Download PDF
          </Button>
        </div>
      </div>
    </Container>
  )
}
