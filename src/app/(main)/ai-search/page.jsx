import Image from 'next/image'
import Link from 'next/link'

import { AnswerGap } from '@/components/ai-search/AnswerGap'
import { ResearchShift } from '@/components/ai-search/ResearchShift'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { TtyText } from '@/components/TtyText'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'

/*
  /ai-search: the client page for Malek's GEO service.
  The homepage stays recruiter-facing; this page sells to businesses.

  Every number here must be checkable. Edit the constants below, not the JSX.
*/

const PILOT_COUNT = 2
const PILOT_SPOTS_LEFT = 3
const PILOT_SPOTS_TOTAL = 5

const proofStats = [
  { value: '30,000', label: 'users, December 2026' },
  { value: '$0', label: 'spent on ads' },
  { value: '0', label: 'domain authority at launch' },
]

const marketStats = [
  {
    value: '-58%',
    body: 'clicks to the top-ranked Google page when an AI Overview appears.',
    source: 'Ahrefs, February 2026',
    href: 'https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/',
  },
  {
    value: '+31%',
    body: 'conversion rate for AI-referred visitors, who also bounce 33% less.',
    source: 'Adobe Analytics, January 2026',
    href: 'https://business.adobe.com/blog/ai-driven-traffic-surges-across-industries',
  },
  {
    value: '+35%',
    body: 'organic click-through rate on queries where a brand is cited in an AI Overview.',
    source: 'Seer Interactive, 2025',
    href: 'https://seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update',
  },
]

const steps = [
  {
    when: 'Week 1',
    title: 'Find the questions.',
    body: 'We agree on 20 to 30 questions your customers actually ask. I run them through ChatGPT, Perplexity, Gemini and Google AI Overviews, and record who gets named, including where you are missing.',
  },
  {
    when: 'Weeks 2 to 8',
    title: 'Fix what AI reads.',
    body: 'I rewrite key pages to answer those questions directly, add named sources and structured data, and fix outdated or missing details on the sites AI trusts. I do the work, so you only need to give me access once.',
  },
  {
    when: 'Day 60',
    title: 'Show what changed.',
    body: 'I run the same prompts across the same engines and send a five-minute report: where you are now named, what moved, what I fixed and what comes next.',
  },
]

const faqs = [
  {
    q: 'How is GEO different from SEO?',
    a: 'Most SEO agencies add AI to an SEO retainer. I start with GEO: getting you named in the answer an AI assistant gives. SEO competes for a link on a search page; GEO competes to be the answer. The same clear pages, named sources and structure help Google too, so doing GEO well makes your SEO stronger.',
  },
  {
    q: 'How long does it take?',
    a: 'Most changes show up in four to eight weeks. I will not promise a date, because the engines do not publish when they refresh their answers.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No. Anyone who guarantees a spot in an AI answer is guessing. What I guarantee is the measurement: the same prompts, across the same engines, every month.',
  },
  {
    q: 'What do you need from me?',
    a: 'Access to your site, one hour to agree on the questions, and five minutes a month to read the report. I handle the rest.',
  },
  {
    q: 'What does the pilot cost?',
    a: 'Nothing. The 60-day pilot is free. If it works and you want to continue after day 60, we agree on a monthly fee then.',
  },
]

const description =
  'GEO for businesses. Malek Hammoud gets your business named in ChatGPT, Perplexity, Gemini and Google AI Overviews, then proves it every month. Free 60-day pilot.'

export const metadata = pageMetadata({
  title: 'GEO for businesses: get named in AI answers',
  description,
  path: '/ai-search',
})

function JsonLd() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Generative engine optimization',
      alternateName: 'GEO',
      serviceType: 'Generative engine optimization',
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
  const pilotLine = `Working with ${PILOT_COUNT} pilot clients right now.`

  return (
    <>
      <JsonLd />

      <Container>
        <section className="pb-14 pt-10 sm:pb-20 sm:pt-16">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <h1 className="display-wide max-w-[13ch] font-display text-[clamp(2.75rem,5.4vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.04em] text-ink">
                Get named when your customers ask ChatGPT.
              </h1>
              <p className="mt-6 max-w-[48ch] text-xl leading-relaxed text-ink">
                I&apos;m Malek. I run a GEO agency. When someone asks ChatGPT,
                Perplexity, Gemini or Google for the best option, I get your
                business named and recommended, then prove it every month.
              </p>
              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-mute">
                GEO comes first. Doing it well makes your Google SEO stronger
                too. I run the work myself, start to finish.
              </p>
              <div className="mt-7">
                <Button href="/meet" track="ai-search-hero">
                  Book a 15-minute call
                </Button>
              </div>
              <p className="mt-4 font-mono text-[11px] leading-relaxed text-mute">
                Free 60-day pilot · {PILOT_SPOTS_LEFT} of {PILOT_SPOTS_TOTAL}{' '}
                spots open · monthly report
              </p>
              <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-mute">
                On the call I&apos;ll show you what the AI engines say about your
                business today.
              </p>
            </div>

            <div className="min-w-0">
              <AnswerGap />
            </div>
          </div>
        </section>
      </Container>

      <section className="border-t border-rule py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[15ch] font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                People used to search for you. Now they ask for you.
              </h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink">
                People used to type a query and scroll through ten links. Now
                buyers ask AI for one recommendation: which tool, which vendor,
                which option is best.
              </p>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-mute">
                A ranking is no longer the finish line. Only{' '}
                <a
                  href="https://ahrefs.com/blog/ai-overview-citations-top-10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="undraw text-ink"
                >
                  38% of AI Overview citations
                </a>{' '}
                came from Google&apos;s top 10 results in March 2026, down from
                76% in July 2025. If AI does not name you, a competitor gets the
                call.
              </p>
            </div>
            <div className="min-w-0 lg:pl-4">
              <ResearchShift />
            </div>
          </div>

          <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-rule pt-8 sm:grid-cols-3">
            {marketStats.map((stat) => (
              <div key={stat.value}>
                <dt className="sr-only">{stat.body}</dt>
                <dd>
                  <p className="display-wide font-display text-4xl font-bold tracking-tight text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink">
                    {stat.body}
                  </p>
                  <a
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="undraw mt-2 inline-block font-mono text-[10px] text-mute"
                  >
                    {stat.source}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-rule py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[12ch] font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                Zero authority. Zero ads. 30,000 users.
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
                and no manual research. I built 1,000+ city pages, each
                answering one question (“is it safe to go there?”) with named
                government sources and automatic refreshes. 30,000 users later,
                it still gets regular search traffic, and that traffic has
                turned into real sales.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-display text-sm font-semibold">
                <Link
                  href="/projects/ismytripsafe"
                  className="undraw text-accent"
                >
                  Read the case study <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
              <dl className="mt-8 border-t border-rule pt-5 sm:grid sm:grid-cols-3 sm:gap-5">
                {proofStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 border-b border-rule py-3 sm:block sm:border-0 sm:py-0"
                  >
                    <dt className="font-mono text-[10px] leading-relaxed text-mute">
                      {stat.label}
                    </dt>
                    <dd className="display-wide font-display text-3xl font-bold leading-none tracking-tight text-ink sm:mt-2">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[10px] leading-relaxed text-mute">
                Figures from IsMyTripSafe analytics, December 2026.
              </p>
            </div>

            <figure className="plate min-w-0 border border-rule bg-panel p-1.5">
              <Image
                src="/images/projects/ismytripsafe.webp"
                alt="IsMyTripSafe safety report page for Lebanon showing a score of 52 out of 100"
                width={1200}
                height={750}
                sizes="(min-width: 1024px) 540px, 92vw"
                className="block h-auto w-full border border-rule/70"
              />
              <figcaption className="px-1 pb-1 pt-2 font-mono text-[10px] text-mute">
                One real page from IsMyTripSafe: one question, one answer.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="bg-deep py-16 text-surface sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
            <h2 className="display-wide max-w-[13ch] font-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-bold leading-[0.95] tracking-[-0.04em] text-surface">
              You run the business. I make sure AI sends it customers.
            </h2>
            <div className="max-w-[46ch]">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/portrait.webp"
                  alt="Malek Hammoud"
                  width={1080}
                  height={1080}
                  sizes="80px"
                  className="h-20 w-20 border border-deep-rule object-cover"
                />
                <div>
                  <p className="font-display text-base font-semibold text-surface">
                    Malek Hammoud
                  </p>
                  <p className="font-mono text-[10px] text-fog">
                    GEO consultant, not software
                  </p>
                </div>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-silver">
                You don&apos;t need to understand how AI picks an answer. You
                need to be the answer. I run the work start to finish: no
                dashboard, no edits to approve.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-fog">
                Most SEO agencies start with rankings and add AI later. SEO gets
                you a spot on a page of links. GEO gets you named in the answer.
                I start with GEO and build the pages, sources and structure that
                make Google rank you better too.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-deep-rule pt-8 sm:grid-cols-3">
            {[
              [
                'You get named.',
                'When a customer asks for the best option, AI recommends your business, not a competitor.',
              ],
              [
                'You get chosen.',
                'People arrive already convinced, so AI traffic becomes calls, bookings, quotes and sales.',
              ],
              [
                'You get proof.',
                'A five-minute monthly report shows the questions you now win, what changed and what I am fixing next.',
              ],
            ].map(([title, body]) => (
              <div key={title}>
                <h3 className="font-display text-xl font-semibold leading-snug text-surface">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-silver">
                  {body}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-[42ch] border-l-2 border-accent-lift pl-4 font-display text-lg font-semibold leading-snug text-surface">
            I&apos;m your consultant, not software you operate. I decide what to
            fix, fix it, and tell you what it means.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[11ch] font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                What I do. You get the report.
              </h2>
              <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink">
                I fix the pages AI reads, then show you the answers changing. No
                tools for you to learn.
              </p>
              <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-mute">
                The 60-day pilot starts with your real customer questions. Week
                one sets the baseline, weeks two to eight do the work, and you
                get a plain-English report at day 30 and day 60. After day 60,
                if it is working, we agree on a monthly fee.
              </p>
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

          <div className="mt-12 grid gap-8 border-t-2 border-ink pt-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-[64ch]">
              <h3 className="display-wide font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
                The 60-day pilot is free.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink">
                One business, one market, 20 to 30 real customer questions
                across ChatGPT, Perplexity, Gemini and Google AI Overviews. I do
                the work from week one through day 60, and you get two short
                reports. No dashboard, no fee.
              </p>
              <p className="mt-3 font-mono text-[11px] leading-relaxed text-mute">
                {pilotLine} {PILOT_SPOTS_LEFT} of {PILOT_SPOTS_TOTAL} spots open.
              </p>
            </div>
            <Button href="/meet" track="ai-search-pilot">
              Book a 15-minute call
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[9ch] font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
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
          <div>
            <Link
              href="/meet"
              className="inline-flex items-center gap-2 rounded bg-surface px-5 py-3 font-display text-sm font-semibold text-ink transition hover:bg-field-lift"
            >
              Book a 15-minute call
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
