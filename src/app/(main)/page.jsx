import Image from 'next/image'
import Link from 'next/link'

import { ArrowLink } from '@/components/Button'
import { Container } from '@/components/Container'
import { ThumbVideo } from '@/components/ThumbVideo'
import { getAllProjects } from '@/lib/projects'
import { buildLog, contactLinks, siteConfig } from '@/lib/site'

export const metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: '/' },
}

function Hero() {
  return (
    <Container className="pb-12 pt-10 sm:pb-16 sm:pt-16">
      <div>
        <p className="intro font-display text-sm font-semibold">
          Malek Hammoud{' '}
          <span className="font-normal text-mute">— Hamilton, Ontario</span>
        </p>

        <h1
          className="intro display-wide mt-5 max-w-[52rem] font-display text-[clamp(2.9rem,5.4vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.04em]"
          style={{ animationDelay: '60ms' }}
        >
          <span className="block">I build software</span>
          <span className="block">that has to work.</span>
        </h1>

        <div className="intro-rule mt-8 h-[3px] w-24 bg-safety" />

        <div className="mt-7 grid gap-y-10 lg:grid-cols-[minmax(0,40rem)_15rem] lg:gap-x-14">
          <div>
            <p
              className="intro max-w-[52ch] text-lg leading-relaxed"
              style={{ animationDelay: '180ms' }}
            >
              Linux distros, weed-finding robots, and local AI. I’m a
              first-year computer science student at McMaster, and I’ve been
              shipping things people actually run since high school.
            </p>

            <p
              className="intro mt-5 flex max-w-[52ch] items-start gap-2.5 text-[15px] leading-relaxed text-mute"
              style={{ animationDelay: '240ms' }}
            >
              <span
                aria-hidden="true"
                className="status-dot mt-[7px] h-2 w-2 shrink-0 rounded-full bg-field"
              />
              <span>
                Looking for a software engineering internship for{' '}
                <span className="font-medium text-ink">Summer 2027</span>.
              </span>
            </p>

            <div
              className="intro mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
              style={{ animationDelay: '300ms' }}
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded bg-ink px-5 py-3 font-display text-sm font-semibold text-surface transition hover:bg-field"
              >
                See the work
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="undraw font-display text-sm font-semibold text-ink"
              >
                Resume (PDF)
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="undraw font-display text-sm font-semibold text-ink"
              >
                Email
              </a>
            </div>
          </div>

          <aside
            className="intro w-full max-w-[15rem] lg:justify-self-end"
            style={{ animationDelay: '200ms' }}
          >
            <div className="plate overflow-hidden rounded border border-rule bg-panel">
              <Image
                src="/images/photos/Malek_Hammoud.webp"
                alt="Malek Hammoud"
                width={1080}
                height={1080}
                sizes="(min-width: 1024px) 15rem, 15rem"
                loading="eager"
                className="aspect-square w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-mute">Malek Hammoud</p>
            <p className="mt-1 text-sm leading-relaxed text-mute">
              The person behind the build log.
            </p>
          </aside>
        </div>
      </div>

      <div
        className="intro-rule mt-12 h-px bg-rule sm:mt-14"
        style={{ animationDelay: '360ms' }}
      />
    </Container>
  )
}

function WorkImage({ image, title, year }) {
  if (!image?.src) {
    return <span aria-hidden="true" className="block aspect-[4/3]" />
  }

  return (
    <div
      className={`plate relative aspect-[4/3] overflow-hidden rounded border border-rule ${
        image.video ? 'bg-deep/90' : 'bg-panel'
      }`}
    >
      {image.video ? (
        <ThumbVideo
          src={image.video}
          poster={image.src}
          label={image.alt}
          className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={image.src}
          alt={image.alt || title}
          fill
          sizes="(min-width: 768px) 42vw, 92vw"
          unoptimized={image.src.endsWith('.gif')}
          className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
        />
      )}

      <span className="pointer-events-none absolute left-3 top-3 rounded-sm border border-rule bg-surface/95 px-2 py-1 font-mono text-2xs font-medium leading-none text-accent shadow-sm">
        {year}
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-surface/95 px-2 py-1 font-display text-2xs font-semibold leading-none text-accent opacity-0 transition duration-300 group-hover:opacity-100"
      >
        Case study ↗
      </span>
    </div>
  )
}

function Work() {
  const projects = getAllProjects()

  return (
    <Container id="work" className="pb-20 pt-12 sm:pb-28 sm:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h2 className="display-wide font-display text-4xl font-bold sm:text-5xl">
            Selected work
          </h2>
          <p className="mt-3 max-w-[50ch] text-lg leading-relaxed text-mute">
            Hardware, software, and the messy seam between them. Each one links
            to the build, the trade-offs, and the code.
          </p>
        </div>
        <ArrowLink href="/projects">
          All {projects.length} projects
        </ArrowLink>
      </div>

      <ol className="mt-10 grid gap-x-8 gap-y-12 sm:mt-12 sm:grid-cols-2 sm:gap-y-16">
        {buildLog.map((entry, index) => (
          <li key={entry.title}>
            <Link
              href={entry.href}
              {...(entry.href.startsWith('http')
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="group block"
            >
              <WorkImage
                image={entry.image}
                title={entry.title}
                year={entry.year}
              />

              <h3 className="mt-4 font-display text-xl font-semibold leading-snug transition group-hover:text-accent">
                {entry.title}
                <sup className="footnote-marker ml-0.5 text-accent">
                  [{index + 1}]
                </sup>
              </h3>
              <p className="mt-1.5 line-clamp-2 max-w-[60ch] text-[15px] leading-relaxed text-mute">
                {entry.subtitle}
              </p>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-14 border-t border-rule pt-6">
        <p className="font-display text-sm font-semibold text-ink">
          Receipts
        </p>
        <ol className="mt-3 grid gap-x-10 gap-y-1.5 font-mono text-xs leading-relaxed text-mute sm:grid-flow-col sm:grid-rows-3">
          {buildLog.map((entry, index) => (
            <li key={entry.title}>
              [{index + 1}] {entry.source}
            </li>
          ))}
        </ol>
      </div>
    </Container>
  )
}

function Now() {
  return (
    <section className="field-panel text-surface">
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
        <div>
          <h2 className="display-wide font-display text-4xl font-bold sm:text-5xl">
            Right now
          </h2>
          <p className="mt-6 max-w-[42ch] font-body text-xl italic leading-snug text-surface/90">
            Most of my time goes into IsMyTripSafe, an autonomous drone-swarm
            search system, and whatever local LLM infrastructure I’m tuning
            that week.
          </p>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-surface/70">
            The rest goes into keeping Flow Arch alive and writing up the hard
            parts on the logs page — so the next person, usually me, doesn’t
            make the same mistake twice.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded bg-surface px-5 py-3 font-display text-sm font-semibold text-field transition hover:bg-field-lift"
            >
              Email me
            </a>
            {contactLinks
              .filter((link) => link.label !== 'Email')
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw self-center font-display text-sm font-semibold text-surface"
                >
                  {link.label}
                </a>
              ))}
          </div>
        </div>

        <dl className="divide-y divide-surface/15 border-t border-surface/20 lg:border-t-0">
          {[
            ['Building', 'IsMyTripSafe · Shadow Stalker · Flow Arch'],
            ['Studying', 'Computer Science, McMaster University'],
            ['Based in', siteConfig.location],
            ['Open to', 'Software engineering internship, Summer 2027'],
          ].map(([label, value]) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt className="font-display text-sm font-semibold text-field-lift">
                {label}
              </dt>
              <dd className="max-w-[40ch] text-[15px] leading-relaxed text-surface/85">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Now />
    </>
  )
}
