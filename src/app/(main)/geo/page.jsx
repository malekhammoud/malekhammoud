import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { TtyText } from '@/components/TtyText'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'

/*
  /geo: the client page for GEO (generative engine optimization) work.
  The homepage stays recruiter-facing; this page sells to businesses.

  Every number here must be checkable. Edit the constants below, not the JSX.
  Leave a value null to hide its line rather than show a guess.
*/

const PILOT_COUNT = 2
// e.g. ['a Hamilton dental clinic', 'a Shopify skincare brand']. null hides it.
const PILOT_NICHES = null
// e.g. 'Free for 90 days, then $X/month'. null shows "pricing on the call".
const PILOT_PRICE = null
const PILOT_SPOTS_LEFT = 1

const proof = [
  { value: '2,000+', label: 'Monthly users, Oct 2026' },
  { value: '1,000+', label: 'City pages, each answering one question' },
  { value: '0', label: 'Paid ads or manual research' },
  { value: '4', label: 'Search engines sending visitors' },
]

const built = [
  {
    title: 'One page per question',
    body: 'Every city gets its own page that answers “is it safe to go there?” in the first lines, with the score and the reasons underneath. AI engines quote pages that answer cleanly.',
  },
  {
    title: 'Named sources on every claim',
    body: 'US, UK and Canadian travel advisories, crime and health data, each cited on the page. A model looking for something to cite finds the sources already listed.',
  },
  {
    title: 'Always current',
    body: 'Reports refresh automatically, so the page an engine reads today reflects today. Stale pages stop getting quoted.',
  },
  {
    title: 'Structured for machines',
    body: 'Clean headings, structured data, a sitemap that updates itself, and IndexNow pings so new pages are found in hours, not weeks.',
  },
]

const steps = [
  {
    n: '01',
    title: 'Audit',
    body: 'We agree on the 20 to 30 questions your customers ask, then I run them through ChatGPT, Perplexity, Gemini and Google AI Overviews. You see who gets named instead of you, and which sources they lean on.',
  },
  {
    n: '02',
    title: 'Fix',
    body: 'Pages that answer those questions directly, structured data, and fixes to the outside sources AI engines already trust: directories, reviews, comparison pages.',
  },
  {
    n: '03',
    title: 'Measure',
    body: 'The same questions, the same engines, every month. You get the citation rate against the day-one baseline, plus visits that came from AI answers.',
  },
]

const method = [
  ['Engines', 'ChatGPT, Perplexity, Gemini, Google AI Overviews'],
  ['Questions', '20 to 30 per client, written with you, fixed for the term'],
  ['Cadence', 'Monthly, same day, logged-out sessions'],
  ['Baseline', 'Recorded before any change ships'],
  ['What counts', 'Named in the answer, linked as a source, or both'],
  ['You get', 'The raw answers, not just a score'],
]

const faqs = [
  {
    q: 'What is GEO?',
    a: 'Generative engine optimization: making your business the one AI assistants name and link when someone asks a question you can answer. SEO gets you ranked. GEO gets you quoted.',
  },
  {
    q: 'Why does it matter now?',
    a: 'AI Overviews and AI Mode carried 14.5% of Google search impressions across 83,991 websites in a study published December 2026, and that is Google alone, before ChatGPT and Perplexity.',
  },
  {
    q: 'How long until I see movement?',
    a: 'Usually four to eight weeks for the first changes in answers. I will not promise a date, because the engines do not publish how often they refresh.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No. Anyone who guarantees a spot in an AI answer is guessing. What I guarantee is the measurement: you see exactly what each engine said, every month.',
  },
  {
    q: 'What do you need from me?',
    a: 'Access to your site, one hour to agree on the questions, and a few minutes a month to approve new pages.',
  },
]

const description =
  'Get your business named when customers ask ChatGPT, Perplexity, Gemini and Google AI. GEO by Malek Hammoud, with the method and the measurements in the open.'

export const metadata = pageMetadata({
  title: 'GEO: get named in AI answers',
  description,
  path: '/geo',
})

function JsonLd() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Generative engine optimization (GEO)',
      serviceType: 'Generative engine optimization',
      description,
      url: `${siteConfig.url}/geo`,
      areaServed: [
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'United States' },
      ],
      provider: {
        '@type': 'Person',
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

function Prompt({ children, dark }) {
  return (
    <p
      className={`font-mono text-[11px] ${dark ? 'text-surface/65' : 'text-mute'}`}
    >
      <span className={dark ? 'text-surface' : 'text-accent'}>$</span>{' '}
      {children}
    </p>
  )
}

export default function Geo() {
  const pilotLine = PILOT_NICHES?.length
    ? `Working with ${PILOT_COUNT} pilot clients: ${PILOT_NICHES.join(' and ')}.`
    : `Working with ${PILOT_COUNT} pilot clients right now.`

  return (
    <>
      <JsonLd />

      <Container>
        <section className="pb-12 pt-10 sm:pb-16 sm:pt-14">
          <Prompt>geo --for your-business</Prompt>
          <h1
            className="display-wide mt-5 max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Get named when your customers ask ChatGPT.
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink">
            People ask AI assistants which clinic, which tool, which place to
            go. I work to get your business into that answer, and I show you the
            numbers every month so you can check.
          </p>
          <p className="mt-5 flex max-w-[54ch] items-start gap-2.5 text-[15px] leading-relaxed text-mute">
            <span
              aria-hidden="true"
              className="status-dot mt-[7px] h-2.5 w-2.5 shrink-0 bg-field"
            />
            <span>
              {pilotLine}{' '}
              {PILOT_SPOTS_LEFT > 0 && (
                <span className="font-medium text-ink">
                  {PILOT_SPOTS_LEFT} pilot spot
                  {PILOT_SPOTS_LEFT === 1 ? '' : 's'} open.
                </span>
              )}
            </span>
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/meet" track="geo-hero">
              Book a 15-minute call
            </Button>
            <a
              href="#proof"
              className="undraw font-display text-sm font-semibold text-ink"
            >
              See the proof <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
      </Container>

      <Container>
        <section
          id="proof"
          aria-label="IsMyTripSafe results"
          className="scroll-mt-24 border-y border-rule py-7 sm:py-8"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {proof.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="display-wide block font-display text-3xl font-bold leading-none tracking-tight text-ink sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 block font-mono text-[11px] leading-relaxed text-mute">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>

      <Container>
        <section className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="min-w-0">
            <Prompt>cat case-study/ismytripsafe.txt</Prompt>
            <h2 className="mt-3">
              <TtyText
                text={'PROOF, ON\nMY OWN SITE.'}
                className="w-full max-w-[17rem] text-ink sm:max-w-[20rem]"
              />
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink">
              Before taking clients, I tested this on my own product.{' '}
              <a
                href="https://ismytripsafe.com"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw text-accent"
              >
                IsMyTripSafe
              </a>{' '}
              answers one question for 1,000+ cities: is it safe to go there?
              It reached 2,000+ monthly users with no ads, most of them arriving
              from search.
            </p>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-mute">
              The useful surprise: Bing, DuckDuckGo and Yahoo together send more
              visitors than Google does. Most people only watch Google.
            </p>
            <Link
              href="/projects/ismytripsafe"
              className="undraw mt-5 inline-block font-display text-sm font-semibold text-accent"
            >
              How it is built <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {built.map((item) => (
              <div
                key={item.title}
                className="plate rounded border border-rule bg-panel p-5"
              >
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <section className="border-t border-rule py-12 sm:py-16">
          <Prompt>./geo --help</Prompt>
          <h2 className="mt-3">
            <TtyText
              text={'HOW IT\nWORKS.'}
              className="w-full max-w-[12rem] text-ink sm:max-w-[14rem]"
            />
          </h2>
          <ol className="mt-8 grid gap-5 lg:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.n}
                className="plate rounded border border-rule bg-panel p-5"
              >
                <span className="font-mono text-[11px] text-accent">
                  {step.n}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </Container>

      <Container>
        <section className="grid gap-10 border-t border-rule py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="min-w-0">
            <Prompt>cat method.txt</Prompt>
            <h2 className="mt-3">
              <TtyText
                text={'THE METHOD,\nIN THE OPEN.'}
                className="w-full max-w-[17rem] text-ink sm:max-w-[20rem]"
              />
            </h2>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-ink">
              A November 2026 review of 152 GEO agencies found only 2 that
              publish their tool, their method and a named client result. 63
              do not say how they measure at all. Here is how I measure.
            </p>
          </div>
          <dl className="plate self-start rounded border border-deep-rule bg-deep p-5 font-mono text-[13px] sm:p-6">
            {method.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 border-b border-deep-rule py-3 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-4"
              >
                <dt className="text-accent-lift">{label}</dt>
                <dd className="text-silver">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>

      <Container>
        <section className="grid gap-10 border-t border-rule py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="min-w-0">
            <Prompt>cat pilot.txt</Prompt>
            <h2 className="mt-3">
              <TtyText
                text={'THE PILOT.'}
                className="w-full max-w-[12rem] text-ink sm:max-w-[14rem]"
              />
            </h2>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-ink">
              90 days, one business, one set of questions. {pilotLine}
            </p>
          </div>
          <div className="plate self-start rounded border border-rule bg-panel p-5 sm:p-6">
            <ul className="space-y-3 text-[15px] leading-relaxed text-ink">
              {[
                'Day-one baseline across four AI engines',
                'New and rewritten pages that answer your customers directly',
                'Structured data and source fixes',
                'A monthly report with the raw answers and the trend',
                'A 15-minute call each month to walk through it',
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="font-mono text-accent">
                    +
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-rule pt-4 font-display text-sm font-semibold text-ink">
              {PILOT_PRICE || 'Pricing on the call, based on your site and market.'}
            </p>
          </div>
        </section>
      </Container>

      <Container>
        <section className="border-t border-rule py-12 sm:py-16">
          <Prompt>cat faq.txt</Prompt>
          <h2 className="mt-3">
            <TtyText
              text={'QUESTIONS.'}
              className="w-full max-w-[13rem] text-ink sm:max-w-[15rem]"
            />
          </h2>
          <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q} className="max-w-[56ch]">
                <dt className="font-display text-lg font-semibold text-ink">
                  {f.q}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-mute">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 font-mono text-[10px] text-mute">
            Sources:{' '}
            <a
              href="https://www.accuranker.com/blog/state-of-ai-search-traffic-2026"
              target="_blank"
              rel="noopener noreferrer"
              className="undraw"
            >
              AccuRanker, AI Search Traffic in Numbers, Dec 15, 2026
            </a>
            .{' '}
            <a
              href="https://verdicting.com/blog/ai-search-agency-proof-study"
              target="_blank"
              rel="noopener noreferrer"
              className="undraw"
            >
              Verdicting, GEO agency study, Nov 30, 2026
            </a>
            . IsMyTripSafe figures from its own analytics, Oct 2026.
          </p>
        </section>
      </Container>

      <section className="field-panel mt-6 text-surface">
        <Container className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Prompt dark>cat contact.txt</Prompt>
            <h2 className="mt-3">
              <TtyText
                text={'WHAT DOES AI\nSAY ABOUT YOU?'}
                className="w-full max-w-[20rem] text-surface sm:max-w-[24rem]"
              />
            </h2>
            <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-surface/80">
              Tell me your business and the question your customers ask. On the
              call I will show you what the AI engines say about you today.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-col lg:items-end">
            <Link
              href="/meet"
              className="inline-flex items-center gap-2 rounded bg-surface px-5 py-3 font-display text-sm font-semibold text-ink transition hover:bg-field-lift"
            >
              Book a 15-minute call
            </Link>
            <a
              href={`mailto:${siteConfig.email}?subject=GEO`}
              className="undraw font-display text-sm font-semibold text-surface"
            >
              Or email me
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}
