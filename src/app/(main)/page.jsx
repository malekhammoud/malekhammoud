import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { MaterializeMedia } from '@/components/MaterializeMedia'
import { PixelStage } from '@/components/PixelStage'
import { ProjectCard } from '@/components/ProjectCard'
import { TtyText } from '@/components/TtyText'
import { getAllLogs } from '@/lib/logs'
import { primaryMedia } from '@/lib/media'
import { getAllProjects, getFeaturedProjects } from '@/lib/projects'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: { absolute: `${siteConfig.name}, Product Systems Engineer` },
  description: siteConfig.description,
  alternates: { canonical: '/' },
}

const stats = [
  { value: '1,300+', label: 'Flow Arch downloads' },
  { value: '2,000+', label: 'IsMyTripSafe users a month' },
  { value: '1st', label: 'Hack the North 2026, Dominion Dynamics track' },
  { value: 'Bronze', label: 'Canada-Wide Science Fair 2024' },
]

function NoteCard({ log }) {
  const media = primaryMedia(log)
  return (
    <Link
      href={`/logs/${log.slug}`}
      className="plate group flex flex-col rounded border border-rule bg-panel p-1.5 transition hover:border-accent"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-rule/70 bg-deep">
        <div className="h-full w-full transition duration-700 group-hover:scale-[1.025]">
          {media?.type === 'video' ? (
            <MaterializeMedia
              key={media.sources.map((source) => source.src).join('|')}
              kind="video"
              sources={media.sources}
              poster={media.poster || undefined}
              wrapperClassName="h-full w-full align-top"
              className="block h-full w-full object-cover"
            />
          ) : media ? (
            <MaterializeMedia
              key={media.src}
              kind="image"
              src={media.src}
              alt={media.alt || log.title}
              loading="lazy"
              wrapperClassName="h-full w-full align-top"
              className="block h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-deep" />
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <div className="flex items-baseline justify-between gap-3 font-mono text-[10px] text-mute">
          <span>{log.date}</span>
          <span className="truncate text-right">{log.category}</span>
        </div>
        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink transition group-hover:text-accent">
          {log.title}
        </h3>
        <p className="mt-auto pt-4 font-display text-sm font-semibold text-accent transition group-hover:translate-x-0.5">
          Read the write-up <span aria-hidden="true">-&gt;</span>
        </p>
      </div>
    </Link>
  )
}

export default function Home() {
  const projects = [...getFeaturedProjects()].sort(
    (a, b) => parseInt(b.year, 10) - parseInt(a.year, 10),
  )
  const allProjectCount = getAllProjects().length
  const logs = getAllLogs()
    .filter((log) => primaryMedia(log))
    .slice(0, 3)

  return (
    <>
      <Container>
        <section className="grid gap-10 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:items-center lg:gap-14">
          <div className="min-w-0">
            <p className="intro font-mono text-[11px] text-mute">
              <span className="text-accent">$</span> whoami
            </p>
            <h1
              className="intro mt-4"
              style={{ animationDelay: '40ms' }}
              aria-label="Malek Hammoud"
            >
              <TtyText
                text={'MALEK\nHAMMOUD'}
                className="w-full max-w-[20rem] text-ink sm:max-w-[23rem]"
              />
            </h1>
            <p className="mt-4 font-mono text-xs text-mute">
              {siteConfig.tagline} / {siteConfig.location}
            </p>
            <p className="intro display-wide mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,4.2vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
              I build software that has to work.
            </p>
            <p className="intro mt-5 max-w-[48ch] text-lg leading-relaxed text-ink">
              A Linux distribution that enforces focus. A rover that finds weeds
              and sprays only those. A travel-safety site 2,000+ people use each
              month to decide where to go. I make models, data, interfaces, and
              hardware work as one system.
            </p>
            <p className="intro mt-5 flex max-w-[48ch] items-start gap-2.5 text-[15px] leading-relaxed text-mute">
              <span
                aria-hidden="true"
                className="status-dot mt-[7px] h-2.5 w-2.5 shrink-0 bg-field"
              />
              <span>
                Open to select{' '}
                <Link href="/ai-search" className="undraw text-ink">
                  client projects
                </Link>{' '}
                and a{' '}
                <span className="font-medium text-ink">Summer 2027</span>{' '}
                internship.
              </span>
            </p>
            <div className="intro mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href="#work">
                See the work <span aria-hidden="true">↓</span>
              </Button>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="undraw font-display text-sm font-semibold text-ink"
              >
                Résumé (PDF)
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="undraw font-display text-sm font-semibold text-ink"
              >
                Email
              </a>
            </div>
          </div>

          <div className="intro min-w-0" style={{ animationDelay: '120ms' }}>
            <PixelStage />
          </div>
        </section>
      </Container>

      <Container>
        <section aria-label="Highlights" className="border-y border-rule py-7 sm:py-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-col-reverse">
                <dt className="mt-2 font-mono text-[11px] leading-relaxed text-mute">
                  {stat.label}
                </dt>
                <dd className="display-wide font-display text-3xl font-bold leading-none tracking-tight text-ink sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>

      <Container>
        <section id="work" className="scroll-mt-24 py-12 sm:py-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] text-mute">
                <span className="text-accent">$</span> ls work/
              </p>
              <h2 className="mt-3">
                <TtyText
                  text={'SELECTED\nWORK.'}
                  className="w-full max-w-[13rem] text-ink sm:max-w-[15rem]"
                />
              </h2>
            </div>
            <Link
              href="/projects"
              className="undraw shrink-0 font-display text-sm font-semibold text-accent"
            >
              All {allProjectCount} projects{' '}
              <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index < 2}
              />
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <section className="grid gap-8 border-t border-rule py-12 sm:py-16 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-12">
          <figure className="plate max-w-sm rounded border border-rule bg-panel p-1.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-rule/70 bg-deep">
              <MaterializeMedia
                kind="image"
                src="/images/portrait.webp"
                alt="Portrait of Malek Hammoud"
                loading="lazy"
                wrapperClassName="h-full w-full align-top"
                className="block h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-1 pb-1 pt-2 font-mono text-[10px] text-mute">
              {siteConfig.name} / {siteConfig.location}
            </figcaption>
          </figure>
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-mute">
              <span className="text-accent">$</span> cat about.txt
            </p>
            <h2 className="mt-3">
              <TtyText
                text={'ABOUT\nME.'}
                className="w-full max-w-[9.5rem] text-ink sm:max-w-[11rem]"
              />
            </h2>
            <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-ink">
              I&apos;m Malek, a first-year computer science student at McMaster. Right
              now I&apos;m maintaining Flow Arch, building{' '}
              <Link href="/ai-search" className="undraw">
                AI search
              </Link>{' '}
              systems that get clients named in ChatGPT answers, running LLMs
              on my own hardware so data stays local, and writing up the hard
              parts. My first computer was a Chromebook
              that wouldn&apos;t let me install Python. Getting around that led
              me to Linux, and to a habit of building the thing I need.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-display text-sm font-semibold">
              <Link href="/about" className="undraw text-accent">
                More about me <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>
        </section>
      </Container>

      <Container>
        <section className="border-t border-rule py-12 sm:py-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] text-mute">
                <span className="text-accent">$</span> ls logs/
              </p>
              <h2 className="mt-3">
                <TtyText
                  text={'LOGS ON\nTHE HARD PARTS.'}
                  className="w-full max-w-[19rem] text-ink sm:max-w-[22rem]"
                />
              </h2>
            </div>
            <Link
              href="/logs"
              className="undraw shrink-0 font-display text-sm font-semibold text-accent"
            >
              All logs <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {logs.map((log) => (
              <NoteCard key={log.slug} log={log} />
            ))}
          </div>
        </section>
      </Container>

      <section className="field-panel mt-6 text-surface">
        <Container className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-[11px] text-surface/65">
              <span className="text-surface">$</span> cat contact.txt
            </p>
            <h2 className="mt-3">
              <TtyText
                text={'GET IN\nTOUCH.'}
                className="w-full max-w-[11rem] text-surface sm:max-w-[13rem]"
              />
            </h2>
            <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-surface/80">
              A project, a role, or a question about something I built. Tell me
              a bit and I&apos;ll reply within a working day.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="undraw mt-6 inline-block max-w-full break-words font-display text-xl font-semibold leading-snug text-surface sm:text-3xl"
            >
              {siteConfig.email}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-col lg:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded bg-surface px-5 py-3 font-display text-sm font-semibold text-ink transition hover:bg-field-lift"
            >
              Send a note
            </Link>
            <Link
              href="/resume"
              className="undraw font-display text-sm font-semibold text-surface"
            >
              Résumé
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
