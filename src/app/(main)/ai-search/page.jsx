import Link from 'next/link'

import { AgentLoop } from '@/components/ai-search/AgentLoop'
import { ShiftChart } from '@/components/ai-search/ShiftChart'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { TtyText } from '@/components/TtyText'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'

/*
  /ai-search: the client page for AI search optimization (also called GEO).
  The homepage stays recruiter-facing; this page sells to businesses.

  Every number here must be checkable. Edit the constants below, not the JSX.
  Leave a value null to hide its line rather than show a guess.
*/

const PILOT_COUNT = 2
// e.g. ['a Hamilton dental clinic', 'a Shopify skincare brand']. null hides it.
const PILOT_NICHES = null
// e.g. 'Free for 60 days, then $X/month'. null shows "pricing on the call".
const PILOT_PRICE = null
const PILOT_SPOTS_LEFT = 3
const PILOT_SPOTS_TOTAL = 5

const proofStats = [
  {
    value: '30,000',
    label: 'users, December 2026',
  },
  {
    value: '1,000+',
    label: 'city pages, each answering one question',
  },
  {
    value: '$0',
    label: 'spent on ads or manual research',
  },
  {
    value: '0',
    label: 'domain authority at launch',
  },
]

const proofMechanisms = [
  {
    title: 'One question per page',
    body: 'Every city answers “is it safe to go there?” in the first lines, with the score and the reasons underneath.',
  },
  {
    title: 'Named sources on every claim',
    body: 'US, UK and Canadian advisories, plus crime, health and disaster data, are linked right on the page.',
  },
  {
    title: 'Built for machines',
    body: 'Clean headings, structured data, a self-updating sitemap and IndexNow pings.',
  },
  {
    title: 'Always current',
    body: 'Reports refresh automatically, so the page an engine reads today reflects today.',
  },
]

const timeline = [
  {
    date: 'May 2024',
    title: 'AI Overviews go live',
    body: 'Google puts an AI answer above the links for every US searcher.',
    href: 'https://blog.google/products-and-platforms/products/search/generative-ai-google-search-may-2024',
  },
  {
    date: 'Mar 2025',
    title: 'AI Mode enters Labs',
    body: 'A reasoning-first search mode with follow-ups and links to the web.',
    href: 'https://blog.google/products-and-platforms/products/search/ai-mode-search',
  },
  {
    date: 'Jul 2025',
    title: 'AI Mode reaches the UK',
    body: 'Rolls out as a tab in Search and the Google app.',
    href: 'https://blog.google/company-news/inside-google/around-the-globe/google-europe/united-kingdom/ai-mode-search-uk',
  },
  {
    date: 'Jan 2026',
    title: 'Gemini 3 takes over',
    body: 'Google makes Gemini 3 the default model for AI Overviews worldwide.',
    href: 'https://blog.google/products-and-platforms/products/search/ai-mode-ai-overviews-updates',
  },
  {
    date: 'May 2026',
    title: 'Agents enter Search',
    body: 'Google I/O brings agentic tasks to Search, a year after AI Mode launched.',
    href: 'https://blog.google/products-and-platforms/products/search/search-io-2026/',
  },
  {
    date: 'Dec 2026',
    title: 'AI answers take 14.5%',
    body: 'AI Overviews and AI Mode account for 14.5% of Google search impressions across 83,991 sites.',
    href: 'https://www.accuranker.com/blog/state-of-ai-search-traffic-2026',
  },
]

const comparisonRows = [
  [
    'Starts from',
    'Keywords, backlinks and rankings',
    'Prompts, citations and the answer',
  ],
  [
    'What moves you',
    'More pages and more links',
    'Named sources, clear answers, structure',
  ],
  [
    'Runs',
    'A manual audit once a month',
    'Continuous updates, reviewed by me',
  ],
  [
    'Reports',
    'Rankings and sessions',
    'Citations, AI-referred visits and revenue',
  ],
  [
    'When answers change',
    'Next quarter’s plan',
    'Course-correct now',
  ],
]

const geoTactics = [
  { label: 'Quotations', lift: 41 },
  { label: 'Statistics', lift: 31 },
  { label: 'Cited sources', lift: 27 },
]

const agents = [
  {
    name: 'Always watching',
    body: 'Industry-specific agents scan your prompts across four engines every day and flag every place you disappear.',
  },
  {
    name: 'Always fixing',
    body: 'Pages, answers, structured data and outside sources are updated weekly, so you stay current as the answers change.',
  },
  {
    name: 'Always proving',
    body: 'A five-minute monthly report: citations, AI-referred visits, what changed and what comes next.',
  },
]

const steps = [
  {
    when: 'Week 1',
    title: 'Baseline.',
    body: 'We agree on 20 to 30 questions your customers actually ask. I run them through ChatGPT, Perplexity, Gemini and Google AI Overviews, and record where you are cited, where you are missing and who gets named instead.',
  },
  {
    when: 'Weeks 2 to 8',
    title: 'Build and run.',
    body: 'I fix your pages, structured data and the sources AI trusts. My agents watch daily and keep drafting; I review and direct the work.',
  },
  {
    when: 'Day 60',
    title: 'Prove it.',
    body: 'Same prompts, same engines. You get citation rate against baseline, AI-referred visits, work shipped and next month’s plan.',
  },
]

const faqs = [
  {
    q: 'What is AI search optimization?',
    a: 'Making your business the answer AI assistants give when someone asks about your category. You may also see it called GEO, generative engine optimization. SEO gets you ranked. This gets you quoted.',
  },
  {
    q: 'Why not just use my SEO agency?',
    a: 'Most SEO agencies optimise blue links and bolt on an AI summary. I start with GEO: prompts, citations and the sources models trust. Good GEO makes SEO stronger too. Your SEO agency can keep the website. This owns the answer.',
  },
  {
    q: 'How long until we see movement?',
    a: 'Usually four to eight weeks for the first changes in answers. I will not promise a date, because the engines do not publish how often they refresh.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No. Anyone who guarantees a spot in an AI answer is guessing. What I guarantee is the measurement: you see exactly what each engine said, every month.',
  },
  {
    q: 'What do you need from me?',
    a: 'Access to your site, one hour to agree on the questions, and a few minutes a month to read the report.',
  },
  {
    q: 'How does pricing work?',
    a: 'The pilot and ongoing fee are set on the call, based on your site, market and how many questions we target.',
  },
]

const description =
  'AI search optimization for businesses. Get cited in ChatGPT, Perplexity, Gemini and Google AI Overviews, with always-on agents, a 60-day pilot and monthly proof.'

export const metadata = pageMetadata({
  title: 'AI search optimization: get named in AI answers',
  description,
  path: '/ai-search',
})

function JsonLd() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI search optimization',
      alternateName: 'Generative engine optimization (GEO)',
      serviceType: 'AI search optimization',
      description,
      url: `${siteConfig.url}/ai-search`,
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

export default function AiSearch() {
  const pilotLine = PILOT_NICHES?.length
    ? `Working with ${PILOT_COUNT} pilot clients: ${PILOT_NICHES.join(' and ')}.`
    : `Working with ${PILOT_COUNT} pilot clients right now.`

  return (
    <>
      <JsonLd />

      <Container>
        <section className="pb-14 pt-10 sm:pb-20 sm:pt-16">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16">
            <div className="min-w-0">
              <h1 className="display-wide max-w-[13ch] font-display text-[clamp(2.75rem,5.4vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.04em] text-ink">
                Get named when your customers ask ChatGPT.
              </h1>
              <p className="mt-6 max-w-[52ch] text-xl leading-relaxed text-ink">
                I&apos;m Malek. I do AI search optimization: I get your business
                cited in ChatGPT, Perplexity, Gemini and Google AI Overviews,
                then prove it every month with the same prompts, same engines,
                same method.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Button href="/meet" track="ai-search-hero">
                  Book a 15-minute call
                </Button>
                <a
                  href="#evidence"
                  className="undraw font-display text-sm font-semibold text-ink"
                >
                  See the proof <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <aside className="border-t-2 border-ink pt-5 lg:border-l-2 lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-[11px] text-mute">60-day pilot</p>
              <p className="display-wide mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-ink">
                {PILOT_SPOTS_LEFT} of {PILOT_SPOTS_TOTAL} spots open.
              </p>
              <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-mute">
                {pilotLine} One set of questions, fixed in week one.
              </p>
              <ul className="mt-6 space-y-2.5 text-[15px] leading-relaxed text-ink">
                {[
                  'Baseline across four AI engines.',
                  'Pages, sources and schema shipped continuously.',
                  'A monthly report with the raw answers.',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[3px] shrink-0 font-mono text-accent"
                    >
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed text-mute">
                Same playbook I used to build IsMyTripSafe to 30,000 users with
                $0 in ads.
              </p>
            </aside>
          </div>
        </section>
      </Container>

      <section
        id="evidence"
        className="scroll-mt-24 border-t border-rule py-16 sm:py-24"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[15ch] font-display text-[clamp(2.25rem,4.2vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                People used to search for you. Now they ask for you.
              </h2>
              <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-mute">
                AI assistants give one answer, not ten links. If your business
                is not in that answer, you are not in the conversation. The
                shift is already measurable, and it is accelerating.
              </p>
            </div>
            <div className="min-w-0 lg:pl-4">
              <ShiftChart />
            </div>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-rule pt-8 sm:grid-cols-3">
            <div>
              <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                2.5B<span className="text-accent">+</span>
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">
                people use Google AI Overviews every month.
              </p>
              <a
                href="https://blog.google/products-and-platforms/products/search/new-controls-website-owners/"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
              >
                Google, June 2026
              </a>
            </div>
            <div>
              <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                1B<span className="text-accent">+</span>
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">
                people use Google AI Mode every month.
              </p>
              <a
                href="https://blog.google/products-and-platforms/products/search/new-controls-website-owners/"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
              >
                Google, June 2026
              </a>
            </div>
            <div>
              <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                +393<span className="text-accent">%</span>
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">
                AI referral traffic to US retail sites, Q1 2026. Those visits
                converted 42% better than non-AI traffic in March.
              </p>
              <a
                href="https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
              >
                Adobe Analytics, April 2026
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-rule pt-8">
            <h3 className="display-wide font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
              Buyers have already moved.
            </h3>
            <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-3">
              <div>
                <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                  46<span className="text-accent">%</span>
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">
                  of AI users start purchase research on an AI platform, up from
                  25% in 2024. Traditional search fell from 43% to 24%.
                </p>
                <a
                  href="https://www.lek.com/insights/consumer-products/thanks-ai-consumers-are-arriving-brand-and-retailer-sites-ready-buy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
                >
                  L.E.K. Consulting, July 2026
                </a>
              </div>
              <div>
                <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                  31<span className="text-accent">%</span>
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">
                  of consumers use AI somewhere in their purchase journey, up
                  from about one in ten in 2025.
                </p>
                <a
                  href="https://www.bcg.com/publications/2026/how-consumers-use-ai-to-shop-and-buy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
                >
                  BCG, December 2026
                </a>
              </div>
              <div>
                <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                  47<span className="text-accent">%</span>
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">
                  of US adults used AI to find a local business in the past
                  month.
                </p>
                <a
                  href="https://www.yext.com/blog/7-data-backed-facts-on-ai-trust-and-consumer-decision-making-in-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
                >
                  Yext, April 2026
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-rule pt-8">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h3 className="display-wide max-w-[16ch] font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
                Search has changed six times since 2024.
              </h3>
              <p className="max-w-[36ch] text-base leading-relaxed text-mute">
                Each shift rewrote who gets seen. Most businesses are still
                optimising for the search page that existed before.
              </p>
            </div>

            <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-x-6 lg:grid-cols-6">
              {timeline.map((item) => (
                <li
                  key={item.date}
                  className="border-l-2 border-rule pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4"
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="undraw font-mono text-[11px] text-accent"
                  >
                    {item.date}
                  </a>
                  <p className="mt-1.5 font-display text-[15px] font-semibold leading-snug text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-mute">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[14ch] font-display text-[clamp(2.25rem,4.2vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                Zero authority. Zero ad spend. 30,000 users.
              </h2>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink">
                Travel is one of the most competitive categories in search.{' '}
                <a
                  href="https://ismytripsafe.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw text-accent"
                >
                  IsMyTripSafe
                </a>{' '}
                was built with no domain authority, no audience, no ad budget
                and no manual research. I built 1,000+ city pages, each answering one
                question (“is it safe to go there?”) with named government
                sources, structured data and automatic refreshes. 30,000 users
                later, it still gets regular search traffic, and that traffic
                has turned into real sales.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-display text-sm font-semibold">
                <Link
                  href="/projects/ismytripsafe"
                  className="undraw text-accent"
                >
                  Read the case study <span aria-hidden="true">-&gt;</span>
                </Link>
                <a
                  href="https://ismytripsafe.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw text-ink"
                >
                  See it live <span aria-hidden="true">-&gt;</span>
                </a>
              </div>
            </div>

            <div className="min-w-0">
              <dl className="grid grid-cols-2 border border-rule bg-surface">
                {proofStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-b border-r border-rule p-5 sm:p-6 [&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <dt className="font-mono text-[10px] leading-relaxed text-mute">
                      {stat.label}
                    </dt>
                    <dd className="display-wide mt-2 font-display text-3xl font-bold leading-none tracking-tight text-ink sm:text-5xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[10px] leading-relaxed text-mute">
                Figures from IsMyTripSafe analytics, December 2026.
              </p>

              <div className="mt-7 grid gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-2">
                {proofMechanisms.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-display text-base font-semibold leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-mute">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[13ch] font-display text-[clamp(2.25rem,4.2vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                GEO is not SEO with a new label.
              </h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink">
                SEO competes for a position on a page of links. GEO competes to
                be the answer: the source an AI model reads, trusts and cites.
              </p>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-mute">
                The signals are different. The speed is different. A page can
                rank number one and never get quoted.
              </p>
              <div className="mt-7 border-l-2 border-accent pl-4">
                <p className="font-display text-lg font-semibold text-ink">
                  We start at GEO. SEO follows.
                </p>
                <p className="mt-1.5 max-w-[46ch] text-[15px] leading-relaxed text-mute">
                  We are a GEO agency, not an SEO agency with a new slide.
                  Answer-first pages, named sources, structured data and fresh
                  facts are what AI engines cite, and the same things classic
                  search rewards. Do GEO properly and SEO improves as a result.
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                <div className="border-t-2 border-ink pt-4">
                  <p className="font-mono text-[10px] leading-relaxed text-mute">
                    Share of AI Overview citations pulled from Google’s top 10
                  </p>
                  <div className="mt-4 space-y-3.5">
                    <div>
                      <div className="flex items-baseline justify-between font-display text-sm font-semibold text-ink">
                        <span>Jul 2025</span>
                        <span>76%</span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full bg-panel">
                        <div className="h-2.5 bg-field" style={{ width: '76%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between font-display text-sm font-semibold text-ink">
                        <span>Mar 2026</span>
                        <span className="text-accent">38%</span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full bg-panel">
                        <div
                          className="h-2.5 bg-accent"
                          style={{ width: '38%' }}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-mute">
                    A top-10 ranking no longer buys a citation.{' '}
                    <a
                      href="https://ahrefs.com/blog/ai-overview-citations-top-10"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="undraw text-ink"
                    >
                      Ahrefs, Mar 2026
                    </a>
                  </p>
                </div>

                <div className="border-t-2 border-ink pt-4">
                  <p className="font-mono text-[10px] leading-relaxed text-mute">
                    Clicks to the top-ranked page when an AI Overview appears
                  </p>
                  <p className="display-wide mt-2 font-display text-5xl font-bold tracking-tight text-accent">
                    -58<span className="text-3xl">%</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    Top-ranking pages lose more than half their clicks.{' '}
                    <a
                      href="https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="undraw text-ink"
                    >
                      Ahrefs, Feb 2026
                    </a>
                    . Seer Interactive tracked a 61% organic CTR drop across
                    3,119 queries.{' '}
                    <a
                      href="https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="undraw text-ink"
                    >
                      Seer, 2025
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-rule pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <p className="font-display text-lg font-semibold text-ink">
                    What moves visibility inside AI answers
                  </p>
                  <a
                    href="https://arxiv.org/abs/2311.09735"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="undraw font-mono text-[10px] text-mute"
                  >
                    Aggarwal et al., KDD 2024
                  </a>
                </div>
                <div className="mt-4 space-y-3">
                  {geoTactics.map((tactic) => (
                    <div
                      key={tactic.label}
                      className="grid grid-cols-[6.5rem_minmax(0,1fr)_3.2rem] items-center gap-3"
                    >
                      <span className="font-display text-sm font-medium text-ink">
                        {tactic.label}
                      </span>
                      <div className="h-2.5 bg-panel">
                        <div
                          className="h-2.5 bg-accent"
                          style={{ width: `${(tactic.lift / 41) * 100}%` }}
                        />
                      </div>
                      <span className="text-right font-mono text-[11px] text-mute">
                        +{tactic.lift}%
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-mute">
                  Research from Princeton and IIT Delhi found those content
                  changes lifted source visibility by up to 40% in generative
                  answers. GEO is a craft with measurable levers, not a
                  buzzword bolted onto an SEO retainer.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 min-w-0 border-t border-ink">
            <div className="hidden grid-cols-[7rem_1fr_1fr] gap-4 border-b border-ink py-3 font-display text-sm font-semibold sm:grid">
              <span aria-hidden="true" />
              <span className="text-mute">SEO agency</span>
              <span className="text-ink">GEO-first, built for AI answers</span>
            </div>
            {comparisonRows.map(([label, oldWay, newWay]) => (
              <div
                key={label}
                className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[7rem_1fr_1fr] sm:gap-4"
              >
                <p className="font-mono text-[10px] leading-relaxed text-mute sm:pt-1">
                  {label}
                </p>
                <div>
                  <p className="font-mono text-[10px] text-mute sm:hidden">
                    SEO agency
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-mute sm:mt-0">
                    {oldWay}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-accent sm:hidden">
                    GEO-first, built for AI answers
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink sm:mt-0">
                    {newWay}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-deep py-16 text-surface sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[12ch] font-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-surface">
                A $100k marketer that doesn’t sleep.
              </h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-silver">
                You get an always-on growth team without hiring one. My
                industry-specific agents watch your market across four AI
                engines every day, find where competitors get picked and you
                don’t, and ship the pages and sources that change the answer.
              </p>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-fog">
                I run the system and review the strategy. You don’t manage the
                machinery. You see more citations, more AI visits and more
                customers, explained in a five-minute monthly report.
              </p>

              <div className="mt-9 border-t border-deep-rule">
                {agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="grid gap-1 border-b border-deep-rule py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-5"
                  >
                    <h3 className="font-display text-base font-semibold text-surface">
                      {agent.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-silver">
                      {agent.body}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 max-w-[34ch] border-l-2 border-accent-lift pl-4 font-display text-lg font-semibold leading-snug text-surface">
                The engines change weekly. Your growth layer keeps up daily.
              </p>
            </div>

            <div className="min-w-0">
              <AgentLoop />
              <p className="mt-4 text-center font-mono text-[10px] leading-relaxed text-fog">
                I run the system and review the strategy. You get the results.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[11ch] font-display text-[clamp(2.25rem,4.2vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                60 days to prove it.
              </h2>
              <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink">
                Three pilot spots. One set of questions. Sixty days to see what
                changes.
              </p>
              <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-mute">
                You get a report every 30 days: citation rate against the
                day-one baseline, AI-referred visits, pages and sources shipped,
                and what comes next. The engines, prompt list, cadence and
                baseline date are published inside.
              </p>
              <p className="mt-5 font-display text-base font-semibold text-ink">
                {PILOT_PRICE ||
                  'Pricing on the call, based on your site and market.'}
              </p>
              <div className="mt-7">
                <Button href="/meet" track="ai-search-pilot">
                  Book a 15-minute call
                </Button>
              </div>
            </div>

            <div className="min-w-0">
              <ol className="border-t-2 border-ink">
                {steps.map((step) => (
                  <li
                    key={step.when}
                    className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[7.5rem_1fr] sm:gap-6"
                  >
                    <span className="font-mono text-xs text-accent sm:pt-1">
                      {step.when}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 max-w-[54ch] text-[15px] leading-relaxed text-mute">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[9ch] font-display text-[clamp(2.25rem,4.2vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                Questions, answered.
              </h2>
              <p className="mt-4 max-w-[28ch] text-base leading-relaxed text-mute">
                No guarantees on rankings. Clear answers on how it works.
              </p>
            </div>

            <dl className="min-w-0 border-t border-ink">
              {faqs.map((item) => (
                <div
                  key={item.q}
                  className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8"
                >
                  <dt className="font-display text-lg font-semibold leading-snug text-ink">
                    {item.q}
                  </dt>
                  <dd className="max-w-[54ch] text-[15px] leading-relaxed text-mute">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="field-panel mt-6 text-surface">
        <Container className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="mt-1">
              <TtyText
                text={'WHAT DOES AI\nSAY ABOUT YOU?'}
                className="w-full max-w-[20rem] text-surface sm:max-w-[24rem]"
              />
            </h2>
            <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-surface/80">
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
            <Link
              href="/contact"
              className="undraw font-display text-sm font-semibold text-surface"
            >
              Or send a note
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
