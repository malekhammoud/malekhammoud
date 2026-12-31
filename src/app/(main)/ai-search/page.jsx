import Link from 'next/link'

import { AnswerGap } from '@/components/ai-search/AnswerGap'
import { FaqLedger } from '@/components/ai-search/FaqLedger'
import { ResearchShift } from '@/components/ai-search/ResearchShift'
import { TimelineSteps } from '@/components/ai-search/TimelineSteps'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { MaterializeMedia } from '@/components/MaterializeMedia'
import { TtyText } from '@/components/TtyText'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'

/*
  /ai-search: the client page for Malek's GEO practice.

  It is laid out as a short field report: the gap (hero specimen), the shift
  (why now), the case file (IsMyTripSafe), the operator's note, the pilot,
  and the questions. Every number must be checkable; edit the data below,
  not the JSX.
*/

const PILOT_SPOTS_LEFT = 3
const PILOT_SPOTS_TOTAL = 5
const PILOT_SPOTS_TAKEN = PILOT_SPOTS_TOTAL - PILOT_SPOTS_LEFT

const proofStats = [
  { value: '30,000', label: 'People who have used it, cumulative' },
  { value: '$0', label: 'Spent on ads' },
  { value: '0', label: 'Domain authority at launch' },
]

const steps = [
  {
    when: 'Week 1',
    title: 'Find the questions.',
    output: 'Baseline list',
    body: 'We lock 20 to 30 questions your buyers ask before they call anyone. I run them through ChatGPT, Perplexity, Gemini and Google AI Overviews and record who gets named. That list is your baseline.',
  },
  {
    when: 'Weeks 2 to 8',
    title: 'Fix what AI reads.',
    output: 'Pages and sources',
    body: 'I rewrite the pages those answers rely on: a direct answer, a named source, current facts, markup an engine can parse. You give me access once; I do the work.',
  },
  {
    when: 'Day 30 + Day 60',
    title: 'Show what changed.',
    output: 'Two short reports',
    body: 'I run the same questions again across the same engines and send a five-minute report: where you are named, what moved, what did not, and what I would do next.',
  },
]

const faqs = [
  {
    q: 'How is GEO different from SEO?',
    a: 'SEO competes for a link on a page of links. GEO competes to be the sentence an AI assistant gives. I do not sell an SEO retainer with AI bolted on; I start with the answer. The same clear pages, named sources and structure usually help Google too, but that is a side effect, not the pitch.',
  },
  {
    q: 'How long does it take?',
    a: 'The baseline is done in week one. Most changes show up in four to eight weeks, but I will not promise a date: the engines do not publish when they refresh their answers. The pilot gives it the full 60 days.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No. Anyone who guarantees a spot in an AI answer is guessing. What I guarantee is the measurement: the same questions, across the same engines, in writing, before and after. If nothing moved, the report says so.',
  },
  {
    q: 'What do you need from me?',
    a: 'To book the call: your business and one question a customer asks. To start: access to your site and one hour to agree on the questions. After that, five minutes to read each report. I do the work; there is no dashboard to learn.',
  },
  {
    q: 'What does the pilot cost?',
    a: 'Nothing for 60 days. I take five businesses at a time because I do the work myself, and I would rather earn five measured before-and-afters than another case study I do not have yet. At day 60, if it worked and you want to continue, I quote a monthly fee; pricing is set on the call. Nothing auto-renews.',
  },
  {
    q: 'How does this turn into revenue?',
    a: 'AI answers show up at the moment someone is deciding who to contact, so when you are named and linked, buyers arrive already warm. The pilot measures the questions you win, before and after; we can also read your analytics for visits from AI tools. I do not guarantee a revenue number, because anyone who does is guessing. I guarantee the measurement.',
  },
  {
    q: 'Who is this not for?',
    a: 'Not for you if you want a ranking guarantee, a login you have to operate, or if you have no site and no customers to build on. It works best when a business already has real customers and an offer worth recommending.',
  },
]

const description =
  'GEO for businesses. Malek Hammoud gets your business named and recommended in ChatGPT, Perplexity, Gemini and Google AI Overviews, so buyers find you first. Free 60-day pilot.'

export const metadata = pageMetadata({
  title: 'GEO agency: turn AI answers into customers',
  description,
  path: '/ai-search',
})

function SectionLabel({ index, children, dark = false }) {
  return (
    <p
      className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
        dark ? 'text-fog' : 'text-mute'
      }`}
    >
      <span className={dark ? 'text-accent-lift' : 'text-accent'}>
        {index}
      </span>
      <span className="mx-2">/</span>
      {children}
    </p>
  )
}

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
  return (
    <>
      <JsonLd />

      <Container>
        <section className="pb-14 pt-8 sm:pb-20 sm:pt-12">
          <p className="intro font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            GEO agency <span className="text-accent">/</span> Customers from AI
            search
          </p>
          <h1 className="intro display-wide mt-5 font-display text-[clamp(2.1rem,10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.045em] text-ink">
            <span className="block">Get chosen when</span>
            <span className="block">your customers</span>
            <span className="block">
              ask <span className="text-accent">ChatGPT.</span>
            </span>
          </h1>

          <div className="mt-8 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
            <div className="min-w-0">
              <p
                className="intro max-w-[40ch] font-body text-[1.25rem] leading-[1.55] text-ink"
                style={{ animationDelay: '80ms' }}
              >
                I&apos;m Malek. I run a GEO agency. When a buyer asks ChatGPT,
                Perplexity, Gemini or Google for the best option, I get your
                business into the answer. Getting named is step one; the
                point is the call, the booking and the sale.
              </p>
              <p
                className="intro mt-4 max-w-[42ch] text-[15.5px] leading-relaxed text-mute"
                style={{ animationDelay: '120ms' }}
              >
                GEO comes first. Doing it well makes your Google SEO stronger
                too. I run the work myself, start to finish.
              </p>
              <div
                className="intro mt-7"
                style={{ animationDelay: '160ms' }}
              >
                <Button href="/meet" track="ai-search-hero">
                  Book a 15-minute call
                </Button>
              </div>
              <p
                className="intro mt-4 font-mono text-[11px] leading-relaxed text-mute"
                style={{ animationDelay: '200ms' }}
              >
                Free 60-day pilot · {PILOT_SPOTS_LEFT} of {PILOT_SPOTS_TOTAL}{' '}
                spots open
              </p>
              <p
                className="intro mt-1.5 font-mono text-[10px] leading-relaxed text-mute"
                style={{ animationDelay: '230ms' }}
              >
                On the call I&apos;ll show you what the AI engines say about
                your business today.
              </p>
            </div>

            <div
              className="intro min-w-0"
              style={{ animationDelay: '140ms' }}
            >
              <AnswerGap />
            </div>
          </div>
        </section>
      </Container>

      <section
        id="shift"
        className="paper-sheet border-t border-rule py-16 sm:py-24"
      >
        <Container>
          <SectionLabel index="01">The shift</SectionLabel>
          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-end lg:gap-16">
            <h2 className="display-wide max-w-[14ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
              People used to search for you. Now they ask for you.
            </h2>
            <div className="max-w-[46ch]">
              <p className="text-[16.5px] leading-relaxed text-ink">
                People used to type a query and scroll through ten links. Now
                buyers ask AI for one recommendation: which tool, which vendor,
                which option is best.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-mute">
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
          </div>

          <div className="mt-12 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <p className="display-wide font-display text-[clamp(5.5rem,11vw,9.5rem)] font-bold leading-[0.8] tracking-[-0.055em] text-accent">
                −58%
              </p>
              <p className="mt-6 max-w-[30ch] font-body text-[1.2rem] leading-snug text-ink">
                clicks to the top-ranked Google page when an AI Overview
                appears.
              </p>
              <a
                href="https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw mt-3 inline-block font-mono text-[10px] text-mute"
              >
                Ahrefs, February 2026
              </a>
            </div>
            <ResearchShift />
          </div>

          <div className="mt-10 grid gap-5 border-t border-rule pt-5 text-[14px] leading-relaxed text-mute sm:grid-cols-2 sm:gap-10">
            <p>
              When AI does send visitors, they convert 31% more and bounce 33%
              less than other traffic.{' '}
              <a
                href="https://business.adobe.com/blog/ai-driven-traffic-surges-across-industries"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw text-ink"
              >
                Adobe Analytics, January 2026
              </a>
            </p>
            <p>
              Queries where a brand is cited in an AI Overview get 35% more
              organic clicks than uncited ones.{' '}
              <a
                href="https://seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update"
                target="_blank"
                rel="noopener noreferrer"
                className="undraw text-ink"
              >
                Seer Interactive, 2025
              </a>
            </p>
          </div>
        </Container>
      </section>

      <section id="proof" className="border-t border-rule py-16 sm:py-24">
        <Container>
          <SectionLabel index="02">Case file</SectionLabel>
          <h2 className="display-wide mt-5 font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-bold leading-[0.93] tracking-[-0.04em] text-ink">
            <span className="block">Zero authority. Zero ads.</span>
            <span className="block">30,000 users.</span>
          </h2>
          <div className="mt-10 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-ink">
                IsMyTripSafe is my own product, not a client. It answers one
                question for 1,000+ cities: is it safe to go there? I built it
                with no domain authority, no audience and no ad budget. 30,000
                people have used it. It still gets regular search traffic, and
                that traffic has turned into real sales.
              </p>
              <p className="mt-4 max-w-[44ch] border-l-2 border-accent pl-4 font-display text-[15px] font-semibold leading-snug text-ink">
                What it proves for your pilot: I know how to take one question
                from nothing to pages an engine can read, cite and trust.
              </p>

              <dl className="mt-7 border-t-2 border-ink">
                {proofStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5"
                  >
                    <dt className="max-w-[22ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-mute">
                      {stat.label}
                    </dt>
                    <dd className="display-wide font-display text-[2rem] font-bold leading-none tracking-tight text-ink tabular-nums">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[10px] leading-relaxed text-mute">
                Cumulative users from IsMyTripSafe analytics, December 2026.
              </p>
              <div className="mt-5">
                <Link
                  href="/projects/ismytripsafe"
                  className="undraw font-display text-sm font-semibold text-accent"
                >
                  Read the full case study <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </div>

            <figure className="plate min-w-0 border border-rule bg-panel p-1.5">
              <div className="relative aspect-[16/10] overflow-hidden border border-rule/70 bg-deep">
                <MaterializeMedia
                  kind="image"
                  src="/images/projects/ismytripsafe.webp"
                  alt="IsMyTripSafe safety report page for Lebanon showing a score of 52 out of 100"
                  loading="lazy"
                  duration={1400}
                  wrapperClassName="h-full w-full align-top"
                  className="block h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-1 pb-1 pt-2 font-mono text-[10px] text-mute">
                <span>Plate 01 / IsMyTripSafe</span>
                <span className="hidden sm:inline">Lebanon, 52 of 100</span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="dark-sheet py-16 text-surface sm:py-24">
        <Container>
          <SectionLabel index="03" dark>
            Who does the work
          </SectionLabel>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,1.52fr)] lg:gap-16">
            <figure className="plate w-full max-w-[240px] self-start border border-deep-rule bg-[#1b1f23] p-1.5">
              <div className="relative aspect-[4/5] overflow-hidden border border-deep-rule/70 bg-deep">
                <MaterializeMedia
                  kind="image"
                  src="/images/portrait.webp"
                  alt="Malek Hammoud"
                  loading="lazy"
                  duration={1100}
                  wrapperClassName="h-full w-full align-top"
                  className="block h-full w-full object-cover grayscale"
                />
              </div>
              <figcaption className="px-1 pb-1 pt-2 font-mono text-[10px] text-fog">
                Malek Hammoud / {siteConfig.location}
              </figcaption>
            </figure>

            <div className="min-w-0 max-w-[62ch]">
              <h2 className="display-wide max-w-[16ch] font-display text-[clamp(2.1rem,3.8vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-surface">
                You run the business. I make sure AI sends it customers.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-silver">
                I&apos;m one person, not an agency with an account team. I built
                IsMyTripSafe to 30,000 users without ads or domain authority. I
                bring the same craft to your business: find the questions
                buyers ask, then build the pages, sources and facts AI reads.
              </p>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-fog">
                Most SEO agencies bolt AI onto a retainer. SEO gets you a link
                on a page; GEO gets you named in the answer. I start with GEO,
                and the same work makes Google rank you better too. When AI
                names you, buyers arrive already convinced. That is how an
                answer turns into revenue.
              </p>
              <blockquote className="mt-8 border-l-2 border-accent-lift pl-5">
                <p className="font-body text-[1.35rem] italic leading-snug text-surface">
                  “You don&apos;t need to understand how AI picks an answer. You
                  need to be the answer.”
                </p>
              </blockquote>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-silver">
                I decide what to fix, fix it, and tell you what it means. No
                dashboard for you to operate.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="pilot" className="paper-sheet py-16 sm:py-24">
        <Container>
          <SectionLabel index="04">The pilot</SectionLabel>
          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-16">
            <h2 className="display-wide max-w-[11ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
              What I do. You get the report.
            </h2>
            <p className="max-w-[44ch] text-[16.5px] leading-relaxed text-ink">
              I fix the pages AI reads, then show you which answers changed and
              what traffic came from them. One hour of your time up front, five
              minutes per report after that.
            </p>
          </div>

          <div className="mt-10">
            <TimelineSteps steps={steps} />
          </div>
        </Container>
      </section>

      <section className="bg-accent text-surface">
        <Container className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-surface/90">
              The 60-day pilot
            </p>
            <p className="display-wide mt-3 font-display text-[clamp(6rem,15vw,12rem)] font-bold leading-[0.78] tracking-[-0.06em] text-surface">
              Free.
            </p>
            <p className="mt-5 font-mono text-[11px] text-surface/90">
              60 days / 20 to 30 prompts / 4 engines
            </p>
          </div>

          <div className="max-w-[52ch]">
            <p className="display-wide font-display text-[1.35rem] font-semibold leading-snug text-surface">
              The point is revenue: more buyers finding you at the moment they
              decide who to call.
            </p>
            <p className="mt-4 text-[1.05rem] leading-[1.55] text-surface">
              One business, one market, 20 to 30 real customer questions across
              ChatGPT, Perplexity, Gemini and Google AI Overviews. I do the work
              from week one through day 60, and you get two short reports. No
              dashboard, no card, no auto-renewal.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-surface/90">
              At day 60, you decide whether to continue. If it worked, I quote a
              monthly fee then; pricing is set on the call. If nothing moved,
              the report says so.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/meet" variant="light" track="ai-search-pilot">
                Book a 15-minute call
              </Button>
              <div className="flex items-center gap-3">
                <span className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: PILOT_SPOTS_TOTAL }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < PILOT_SPOTS_TAKEN
                          ? 'h-2.5 w-2.5 bg-ink'
                          : 'h-2.5 w-2.5 border border-surface'
                      }
                    />
                  ))}
                </span>
                <span className="font-mono text-[11px] text-surface">
                  {PILOT_SPOTS_TAKEN} taken · {PILOT_SPOTS_LEFT} open
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="faq"
        className="paper-sheet border-t border-rule py-16 sm:py-24"
      >
        <Container>
          <SectionLabel index="05">Questions</SectionLabel>
          <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 className="display-wide max-w-[9ch] font-display text-[clamp(2.4rem,4.6vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink">
                Questions, answered.
              </h2>
              <p className="mt-4 max-w-[26ch] text-[15.5px] leading-relaxed text-mute">
                No guarantees on rankings. Straight answers on what the pilot is
                and what it is not.
              </p>
            </div>
            <div className="min-w-0">
              <FaqLedger faqs={faqs} />
            </div>
          </div>
        </Container>
      </section>

      <section className="field-panel text-surface">
        <Container className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2>
              <TtyText
                text={'TURN AI ANSWERS\nINTO CUSTOMERS.'}
                playOnView
                className="w-full max-w-[21rem] text-surface sm:max-w-[34rem]"
              />
            </h2>
            <p className="mt-6 max-w-[52ch] text-[1.15rem] leading-relaxed text-surface/85">
              Send me your business and one question a customer asks when they
              are ready to buy. On the call I will show you what ChatGPT,
              Perplexity, Gemini and Google say about you today, who they name
              instead, and how to get your business into that answer.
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
