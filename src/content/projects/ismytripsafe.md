---
slug: ismytripsafe
title: 'IsMyTripSafe: Destination Safety Scores'
subtitle: >-
  A 0–100 safety score for 1,000+ cities, built from government sources and
  live web research.
summary: >-
  A destination-safety site that turns about 22 indicators (government
  advisories, crime, governance, health, disasters) and live web research into
  one 0–100 score and a written verdict per city. 2,000+ monthly users as of
  Oct 2026.
category: Full-Stack / Systems
year: '2026'
status: PRODUCTION
metrics:
  - label: Monthly Users
    value: 2,000+ (Oct 2026)
  - label: Cities
    value: 1,000+
  - label: Model Calls
    value: 1 per city
  - label: Scoring
    value: Non-compensatory
badge: 2,000+ Monthly Users · Automated Pipeline
featured: true
media:
  - type: image
    src: /images/projects/ismytripsafe/1788828297555-ismytripsafe-lebanon.png
    width: 1276
    height: 986
    alt: IsMyTripSafe report page for Lebanon showing the safety score and breakdown
    caption: A city report with its 0–100 score and the indicators behind it.
thumb:
  type: image
  src: /images/projects/ismytripsafe.webp
  alt: IsMyTripSafe
stack:
  - TypeScript
  - Next.js
  - OpenRouter (free models)
  - Leaflet / 3D globe
  - PostHog
links:
  - label: Live Site
    href: 'https://ismytripsafe.com'
caseStudyText:
  problem: >-
    Travel safety information is scattered and inconsistent. The US, UK, and
    Canada each grade a country on their own scale, at their own cadence, in
    their own wording, and none of it says what walking around a specific city
    is like. "Is it safe to go there?" needs one answer with the reasons
    underneath.
  constraint: >-
    Research had to cost almost nothing. Reports run on OpenRouter's free-model
    tier, so each city gets exactly one model call. Every search and crawl
    happens in plain code (no model tool loops), and results are cached with
    stale-while-revalidate so a returning visitor never spends quota. Scoring
    also had to be non-compensatory: a clean-air figure must never average away
    a "Do Not Travel" advisory.
  whatIBuilt: >-
    A Next.js 16 pipeline where POST /api/research streams a report in about
    10 seconds. It geocodes the city, fetches structured indicators (homicide,
    terrorism, road deaths, rule of law, corruption, air quality, nearby
    hospitals, live disaster alerts), ingests the US, UK, and Canada advisory
    feeds, then runs a keyless web-research pass (Google News RSS, DuckDuckGo
    HTML, and article extracts, one per domain). One free model writes the
    verdict from that dossier.


    The scoring engine bands each signal to 0–100, averages within the crime,
    conflict, advisory, and institutions pillars, then combines pillars with a
    severity-weighted power mean and hard caps (a level-4 advisory caps the
    score at 20). City-level inputs (Numbeo, FBI data, metro size) let two
    cities in the same country score differently.
  outcome: >-
    A free, current score and breakdown for 1,000+ cities, used by 2,000+
    people a month (Oct 2026), with no manual research after launch. Nobody
    reviews each report, so the scoring engine has to be right on its own.
---
