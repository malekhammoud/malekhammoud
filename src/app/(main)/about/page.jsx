import Link from 'next/link'

import { Container } from '@/components/Container'
import { MaterializeMedia } from '@/components/MaterializeMedia'
import { TtyText } from '@/components/TtyText'
import { pageMetadata } from '@/lib/og'
import { contactLinks, siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Malek Hammoud, a first-year McMaster CS student in Hamilton, ON: robots, a Linux distribution, two internships, a failed startup, a travel-safety site, and GEO work for clients.',
  path: '/about',
  type: 'profile',
})

function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${siteConfig.url}/about`,
    mainEntity: {
      '@type': 'Person',
      name: siteConfig.name,
      url: siteConfig.url,
      image: `${siteConfig.url}/images/portrait.webp`,
      jobTitle: siteConfig.tagline,
      email: `mailto:${siteConfig.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hamilton',
        addressRegion: 'ON',
        addressCountry: 'CA',
      },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'McMaster University',
        url: 'https://www.mcmaster.ca',
      },
      sameAs: Object.values(siteConfig.socials),
    },
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

const chapters = [
  {
    year: 'First computer',
    heading: 'The Chromebook detour.',
    body: 'My first computer was a Chromebook, and it wouldn’t let me install Python. I found Crostini, got a Debian container running, and did the work the laptop was built to refuse. That was my way into Linux. Today I live in the terminal: Flow Arch on my laptop, Ubuntu on my servers because stable matters, and pacman as the package manager I judge every other one against.',
  },
  {
    year: '2023',
    heading: 'The beginning was robots and games.',
    body: 'My first serious builds were in high school. A maze-solving robot car, with its breadth-first search proven in a simulation first, won an award at TVSEF 2023. Then came Java games: a two-player physics platformer and a tile-based arcade game whose enemies pathfind. Planes falling out of the sky in my own code taught me more about game loops and collisions than any tutorial.',
  },
  {
    year: '2023–2024',
    heading: 'Then hardware.',
    body: 'GreenGuardian was a robot that drove through fields, found invasive weeds with an on-device TensorFlow Lite model, and used colour to aim a spray at only the weed. It reached 94% detection precision, cut herbicide use by about 90%, and won bronze at the Canada-Wide Science Fair. Alongside it I built a drone that finds litter, GPS-tags it, and puts it on a live map.',
  },
  {
    year: '2024–2026',
    heading: 'Making software people run.',
    body: 'Two full-stack internships before university, then a run as technical co-founder of Outley.ai, an autonomous go-to-market agent. We shut it down in September 2026 with no customers. At Hack the 6ix, Basil Home AI, a smart fridge running QNX on a Raspberry Pi, won Deloitte’s Best Use of AI for Green. At Hack the North we made the top 32 of 250+ teams in 2025 and won the Dominion Dynamics track in 2026. Since then I’ve focused on things built to keep running: IsMyTripSafe, a travel-safety site with over 2,000 monthly users (Oct 2026), and 22 automated scrapers on Apify.',
  },
  {
    year: '2025–2026',
    heading: 'The OS detour.',
    body: 'I got tired of fighting my own computer, so I shipped my own. Flow Arch is an Arch Linux distribution that enforces focus at the compositor level: do not disturb for the whole OS. It closes distracting windows by title, checks what is on screen, and can shut the computer off at a deadline. It passed 1,300 downloads, won a SourceForge Rising Star Award, and has been my daily driver since.',
  },
  {
    year: 'Now',
    heading: 'Currently.',
    body: 'I’m in first-year computer science at McMaster. Most weeks I’m maintaining Flow Arch, building GEO systems for clients, running LLMs locally with MLX so data never leaves the machine, and writing up the hard parts in the logs. I’m open to select client projects and Summer 2027 roles.',
  },
]

const fieldNotes = [
  {
    src: '/images/photos/IMG_0920.webp',
    alt: 'GreenGuardian project board at the Canada-Wide Science Fair',
    caption: 'CWSF 2024 / GreenGuardian',
    href: '/projects/greenguardian',
  },
  {
    src: '/images/photos/ht6ix.webp',
    alt: 'Malek and teammates at Hack the 6ix',
    caption: 'Hack the 6ix 2025 / Deloitte Green AI',
    href: '/projects/basil-home-ai',
  },
  {
    src: '/images/photos/htn.webp',
    alt: 'The Shadow Stalker team at Hack the North 2026',
    caption: 'Hack the North 2026 / Shadow Stalker',
    href: '/logs/shadow-stalker',
  },
]

const honours = [
  {
    year: '2026',
    item: 'Hack the North 2026, 1st Place, Dominion Dynamics Track (Shadow Stalker)',
  },
  {
    year: '2026',
    item: 'Sheridan Datathon 2026, 3rd Place (PANCAKESS)',
  },
  {
    year: '2026',
    item: 'SourceForge Rising Star Award (Flow Arch)',
  },
  {
    year: '2025',
    item: 'Hack the North 2025, Finalist, Top 32 of 250+ teams',
  },
  {
    year: '2025',
    item: 'Hack the 6ix 2025, Winner, Deloitte “Best Use of AI for Green” (Basil Home AI)',
  },
  {
    year: '2024',
    item: 'Canada-Wide Science Fair 2024, Bronze Medal (GreenGuardian)',
  },
]

export default function About() {
  return (
    <>
      <PersonJsonLd />
      <Container>
        <header className="max-w-[62ch] py-14 sm:py-20">
          <p className="mb-4 text-xs text-mute">
            <span className="text-accent">$</span> cat about.txt
          </p>
          <h1 className="mt-3">
            <TtyText
              text={'HOW I\nGOT HERE.'}
              className="w-full max-w-[13rem] text-ink sm:max-w-[15rem]"
            />
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-mute">
            The short version: robots, a Linux distribution, two internships, a
            startup that failed, a travel-safety site with 2,000+ monthly users,
            and a habit of building the thing I need instead of waiting for it.
          </p>
        </header>
      </Container>

      <Container>
        <div className="grid gap-12 pb-16 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="space-y-12">
            {chapters.map((chapter) => (
              <section key={chapter.heading} className="border-t border-rule pt-6">
                <p className="font-mono text-xs font-medium text-accent">
                  {chapter.year}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  {chapter.heading}
                </h2>
                <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-mute">
                  {chapter.body}
                </p>
              </section>
            ))}
          </div>

          <aside>
            <div className="lg:sticky lg:top-28">
              <div className="plate overflow-hidden rounded border border-rule bg-panel p-1.5">
                <MaterializeMedia
                  kind="image"
                  src="/images/portrait.webp"
                  alt="Portrait of Malek Hammoud"
                  width={1080}
                  height={1080}
                  wrapperClassName="w-full"
                  className="block aspect-[4/5] h-auto w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-xs text-mute">
                Malek Hammoud / Product Systems Engineer
              </p>

              <dl className="mt-8 space-y-4 border-t border-rule pt-5 text-sm">
                {[
                  ['Now', 'First-year CS (Co-op) at McMaster'],
                  ['Open to', 'Client projects, Summer 2027 roles'],
                  ['Based in', siteConfig.location],
                  [
                    'Email',
                    <a
                      key="email"
                      href={`mailto:${siteConfig.email}`}
                      className="undraw break-words"
                    >
                      {siteConfig.email}
                    </a>,
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3">
                    <dt className="font-display text-sm font-semibold text-field">
                      {label}
                    </dt>
                    <dd className="text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Container>

      <Container>
        <section className="border-t border-rule py-14 sm:py-20">
          <div className="mb-6">
            <p className="mb-3 text-xs text-mute">
              <span className="text-accent">$</span> ls photos/
            </p>
            <h2 className="mt-3">
              <TtyText
                text={'FIELD\nNOTES.'}
                className="w-full max-w-[8.5rem] text-ink sm:max-w-[10rem]"
              />
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {fieldNotes.map((photo) => (
              <Link
                key={photo.src}
                href={photo.href}
                className="plate group block rounded border border-rule bg-panel p-1.5 transition last:col-span-2 hover:border-accent sm:last:col-span-1"
              >
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-rule/70 bg-deep">
                    <div className="h-full w-full transition duration-700 group-hover:scale-[1.03]">
                      <MaterializeMedia
                        key={photo.src}
                        kind="image"
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        wrapperClassName="h-full w-full align-top"
                        className="block h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between gap-2 px-1 pb-1 font-mono text-[10px] leading-relaxed text-mute transition group-hover:text-ink">
                    <span>{photo.caption}</span>
                    <span aria-hidden="true" className="text-accent">
                      -&gt;
                    </span>
                  </figcaption>
                </figure>
              </Link>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <div className="border-t border-rule py-14 sm:py-20">
          <h2 className="mt-1">
            <TtyText
              text={'HONOURS &\nRESULTS.'}
              className="w-full max-w-[14rem] text-ink sm:max-w-[16rem]"
            />
          </h2>
          <div className="mt-6 border-t border-rule">
            {honours.map((row) => (
              <div
                key={row.item}
                className="grid gap-2 border-b border-rule py-4 sm:grid-cols-[6rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-xs text-accent">{row.year}</span>
                <p className="max-w-[58ch] text-[15px] leading-relaxed">
                  {row.item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <Container>
        <section className="border-t border-rule py-12 sm:py-16">
          <div className="max-w-[64ch]">
            <p className="font-mono text-[11px] text-mute">
              <span className="text-accent">$</span> cat mark.txt
            </p>
            <h2 className="mt-4">
              <TtyText
                text={'COMPLEX SYSTEMS,\nMADE LEGIBLE.'}
                className="w-full max-w-[19rem] text-ink sm:max-w-[22rem]"
              />
            </h2>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink">
              The M comes from the Linux console font: an 8×16 grid of square
              pixels. No curves, no gradients. It looks the same in a terminal
              as it does here.
            </p>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-mute">
              The pattern behind it is a Penrose tiling, made by projecting a
              five-dimensional grid onto a plane. It never repeats, yet
              every piece fits. That’s how I like to build: take something too
              complex to hold in your head, flatten it, and make it make sense.
            </p>
            <p className="mt-4 font-mono text-xs text-accent">
              TTY M / 8×16 bitmap · Penrose P3 / 5D -&gt; 2D
            </p>
          </div>
        </section>
      </Container>

      <section id="contact" className="field-panel text-surface">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="mt-1">
              <TtyText
                text={'GET IN\nTOUCH.'}
                className="w-full max-w-[11rem] text-surface sm:max-w-[13rem]"
              />
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-surface/80">
              I take on select client projects (GEO systems, product
              engineering, data and autonomous systems) and I’m looking for
              Summer 2027 roles. Tell me what you’re building and I’ll tell you
              straight whether I’m the right person.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="undraw mt-8 inline-block max-w-full break-words font-display text-xl font-semibold leading-snug text-surface underline decoration-surface/30 underline-offset-8 transition hover:decoration-surface sm:text-3xl"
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
            {contactLinks
              .filter((link) => link.label !== 'Email' && link.label !== 'Contact')
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw font-display text-sm font-semibold text-surface"
                >
                  {link.label} <span aria-hidden="true">[^]</span>
                </a>
              ))}
            <Link
              href="/resume"
              className="undraw font-display text-sm font-semibold text-field-lift"
            >
              Résumé
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
