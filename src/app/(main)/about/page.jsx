import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { contactLinks, siteConfig } from '@/lib/site'

export const metadata = {
  title: 'About',
  description:
    'How Malek Hammoud got here: maze robots and Java games, a Canada-Wide Science Fair bronze medal, an Arch Linux distribution, hackathon wins, and first-year CS at McMaster.',
  alternates: { canonical: '/about' },
}

const chapters = [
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
    body: 'I got tired of fighting my own computer, so I shipped my own. Flow Arch is an Arch Linux distribution with compositor-level focus enforcement — the OS version of do not disturb. It blocks distracting windows by title, screen-samples what you’re actually looking at, and can even switch your computer off at a deadline. It passed 700 downloads and picked up the SourceForge Rising Star Award.',
  },
  {
    year: '2025–2026',
    heading: 'Making software people run.',
    body: 'Two full-stack internships before university. At Hack the 6ix, Basil Home AI — a smart fridge running QNX RTOS on a Raspberry Pi — won Deloitte’s Best Use of AI for Green. Hack the North put us in the top 32 of 250+ teams. From there the work shifted to things meant to stay running: IsMyTripSafe, a travel-safety platform now serving over two thousand monthly users (as of Oct 2026), and a fleet of 22 autonomous scrapers on Apify.',
  },
  {
    year: 'Now',
    heading: 'Currently.',
    body: 'I’m in first-year computer science at McMaster. Most weeks I’m keeping Flow Arch alive, tuning self-hosted LLMs with MLX so data never leaves the machine, and writing up the hard parts on the logs page. I’m looking for a software engineering internship for Summer 2027.',
  },
]

const honours = [
  { year: '2025', item: 'Hack the 6ix — Winner, Deloitte “Best Use of AI for Green”' },
  { year: '2025', item: 'Hack the North — Top 32 finalist' },
  { year: '2025', item: 'SourceForge Rising Star Award — Flow Arch OS' },
  { year: '2025', item: 'Microsoft Sustainability Challenge — Top 5 of 172 teams' },
  { year: '2025', item: 'AP Computer Science A — 5/5' },
  { year: '2024', item: 'TKS Global Hackathon — Top 4 winner' },
  { year: '2024', item: 'Canada-Wide Science Fair — Bronze medalist, GreenGuardian' },
]

export default function About() {
  return (
    <>
      <Container>
        <header className="max-w-[62ch] py-14 sm:py-20">
          <h1 className="display-wide font-display text-4xl font-bold sm:text-5xl">
            How I got here.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-mute">
            A short version of a long story: robots, a Linux distribution, two
            internships, and a habit of building the thing I needed instead of
            waiting for it to exist.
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
                <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-mute">
                  {chapter.body}
                </p>
              </section>
            ))}
          </div>

          <aside>
            <div className="lg:sticky lg:top-28">
              <div className="plate overflow-hidden rounded border border-rule bg-panel">
                <Image
                  src="/images/portrait.jpg"
                  alt="Malek holding GreenGuardian, a plywood rover with an orange spray arm and exposed wiring, at the Canada-Wide Science Fair"
                  width={2573}
                  height={3071}
                  sizes="(min-width: 1024px) 20rem, 100vw"
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-xs text-mute">
                GreenGuardian — Canada-Wide Science Fair, 2024
              </p>

              <dl className="mt-8 space-y-4 border-t border-rule pt-5 text-sm">
                {[
                  ['Now', 'First-year CS @ McMaster'],
                  ['Seeking', 'Internship, Summer 2027'],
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
        <div className="border-t border-rule py-14 sm:py-20">
          <h2 className="display-wide font-display text-3xl font-bold sm:text-4xl">
            Honours &amp; results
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

      <section id="contact" className="field-panel text-surface">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="display-wide font-display text-4xl font-bold sm:text-5xl">
              Get in touch.
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-surface/75">
              I read email and answer every reasonable note — a co-op
              opportunity, a question about Flow Arch, or just a hello.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-8 inline-block font-display text-2xl font-semibold text-surface underline decoration-surface/30 underline-offset-8 transition hover:decoration-surface sm:text-3xl"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:items-end lg:gap-2">
            {contactLinks
              .filter((link) => link.label !== 'Email')
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw font-display text-sm font-semibold text-surface"
                >
                  {link.label} ↗
                </a>
              ))}
            <Link
              href="/resume"
              className="undraw font-display text-sm font-semibold text-field-lift"
            >
              Resume
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
