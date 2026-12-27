import Link from 'next/link'

import { Container } from '@/components/Container'
import { MaterializeMedia } from '@/components/MaterializeMedia'
import { TtyText } from '@/components/TtyText'
import { contactLinks, siteConfig } from '@/lib/site'

export const metadata = {
  title: 'About',
  description:
    'Malek Hammoud is a product systems engineer in Hamilton, ON. Robots, a Linux distribution, two internships, a failed startup, an AI search product, and GEO systems for clients.',
  alternates: { canonical: '/about' },
}

const chapters = [
  {
    year: 'First computer',
    heading: 'The Chromebook detour.',
    body: 'My first computer was a Chromebook, and it would not let me install Python. So I went looking for a way around it, found Crostini, and ended up with a Debian container doing the work my laptop was supposed to refuse. That was the bridge into Linux: a locked-down machine taught me how to build anyway. These days I live in the terminal. Flow Arch is my daily driver on the laptop, Ubuntu runs my servers because stable matters, and pacman is the package manager I judge everything else against.',
  },
  {
    year: '2023',
    heading: 'The beginning was robots and games.',
    body: 'My first serious builds were in high school. A maze-solving robot car proved a breadth-first search on a Raspberry Pi Pico and won an award at TVSEF 2023. Then came Java games — a two-player physics platformer and a tile-based arcade with enemies that genuinely pathfind. I learned more about loops and collision response from aircraft falling out of the sky in my own code than from any tutorial.',
  },
  {
    year: '2023–2024',
    heading: 'Then hardware.',
    body: 'GreenGuardian was an autonomous robot that drove through fields, found invasive weeds with an on-device TensorFlow Lite model, and used colour to aim a spray at only the weed. It hit 94% detection precision, cut sprayed herbicide by roughly 90%, and brought home bronze from the Canada-Wide Science Fair. Around it I built a drone that finds litter, GPS-tags it, and files it to a live map.',
  },
  {
    year: '2025',
    heading: 'The OS detour.',
    body: 'I got tired of fighting my own computer, so I shipped my own. Flow Arch is an Arch Linux distribution with compositor-level focus enforcement — the OS version of do not disturb. It blocks distracting windows by title, screen-samples what you’re actually looking at, and can even switch your computer off at a deadline. It passed 1,300 downloads, picked up the SourceForge Rising Star Award, and has been my daily driver since.',
  },
  {
    year: '2025–2026',
    heading: 'Making software people run.',
    body: 'Two full-stack internships before university, then a co-founder run at Outley.ai — an autonomous go-to-market agent we shut down in September 2026 with no customers. At Hack the 6ix, Basil Home AI — a smart fridge running QNX RTOS on a Raspberry Pi — won Deloitte’s Best Use of AI for Green. Hack the North put us in the top 32 of 250+ teams in 2025, and first place in the Dominion Dynamics track in 2026. From there the work shifted to things meant to stay running: IsMyTripSafe, a travel-safety platform now serving over two thousand monthly users (as of Oct 2026), and a fleet of 22 autonomous scrapers on Apify.',
  },
  {
    year: 'Now',
    heading: 'Currently.',
    body: 'I’m in first-year computer science at McMaster. Most weeks I’m keeping Flow Arch alive, building GEO systems for clients, tuning self-hosted LLMs with MLX so data never leaves the machine, and writing up the hard parts on the notes page. I’m open to select client projects and to Summer 2027 roles.',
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
    alt: 'Team at Hack the North',
    caption: 'Hack the North 2026 / Shadow Stalker',
    href: '/logs/shadow-stalker',
  },
]

const honours = [
  {
    year: '2026',
    item: 'Hack the North 2026 — 1st Place, Dominion Dynamics Track (Shadow Stalker)',
  },
  {
    year: '2026',
    item: 'Sheridan Datathon 2026 — 3rd Place (PANCAKESS)',
  },
  {
    year: '2026',
    item: 'SourceForge Rising Star Award — Flow Arch OS',
  },
  {
    year: '2025',
    item: 'Hack the North 2025 — Finalist, Top 32 of 250+ teams',
  },
  {
    year: '2025',
    item: 'Hack the 6ix — Winner, Deloitte “Best Use of AI for Green” (Basil Home AI)',
  },
  {
    year: '2024',
    item: 'Canada-Wide Science Fair — Bronze Medalist (GreenGuardian)',
  },
]

export default function About() {
  return (
    <>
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
            A short version of a long story: robots, a Linux distribution, two
            internships, a startup that failed honestly, an AI search product
            serving 2,000+ monthly users, and a habit of building the thing I
            needed instead of waiting for it to exist.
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
                  alt="Headshot portrait of Malek Hammoud"
                  width={1080}
                  height={1080}
                  wrapperClassName="w-full"
                  className="block aspect-[4/5] h-auto w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-xs text-mute">
                Malek Hammoud — Product Systems Engineer
              </p>

              <dl className="mt-8 space-y-4 border-t border-rule pt-5 text-sm">
                {[
                  ['Role', 'Product Systems Engineer'],
                  ['Now', 'First-year CS @ McMaster'],
                  ['Open to', 'Client projects, Summer 2027'],
                  ['Located', siteConfig.location],
                  ['Email', siteConfig.email],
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
              The M comes from the Linux console font: an 8x16 grid of square
              pixels. No curves, no gradients. It looks the same in a terminal
              as it does here.
            </p>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-mute">
              The pattern behind it is a Penrose tiling, made by flattening a
              five-dimensional grid onto a flat surface. It never repeats, yet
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
              I’m open to select client projects — GEO systems, product
              engineering, data and autonomous systems — and to Summer 2027
              roles. Tell me what you’re building and I’ll tell you honestly
              whether I’m the right person.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="undraw mt-8 inline-block font-display text-2xl font-semibold text-surface underline decoration-surface/30 underline-offset-8 transition hover:decoration-surface sm:text-3xl"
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
                  {link.label} [^]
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
