---
# TODO(confirm): which part of EcoSphere did Malek build on the team of four?
# TODO(confirm): which data APIs were used? Stack says NASA/NOAA/USGS/IUCN, older copy also named eBird and GBIF.
slug: ecosphere
title: 'EcoSphere: Wildlife Conservation Dashboard'
subtitle: Species ID, team chat, and forest analytics in one dashboard.
summary: >-
  A React dashboard that puts three tools conservation teams usually juggle on
  one screen: Gemini species identification from photos, SendBird team chat,
  and forest and climate analytics on a Leaflet map. Built by a team of four at
  SolutionHacks 2025.
category: Full-Stack / AI
year: '2025'
status: HACKATHON PROJECT
metrics:
  - label: Event
    value: SolutionHacks 2025
  - label: Species ID
    value: Gemini (photo upload)
  - label: Chat
    value: SendBird
  - label: Maps / Charts
    value: Leaflet + Recharts
badge: SolutionHacks 2025 · Conservation Dashboard
featured: false
media:
  - type: image
    src: /images/projects/ecosphere.webp
    width: 800
    height: 384
    alt: EcoSphere dashboard with species ID, chat, and forest analytics panels
    caption: The EcoSphere dashboard.
thumb:
  type: image
  src: /images/projects/ecosphere.webp
  alt: EcoSphere
stack:
  - React / Vite
  - TypeScript
  - Google Gemini
  - NASA / NOAA / USGS / IUCN APIs
  - SendBird
  - Leaflet / Recharts
  - Clerk
  - Tailwind CSS
links:
  - label: Website
    href: 'https://www.eco-sphere.co/'
  - label: Devpost
    href: 'https://devpost.com/software/ecosphere-your-environmental-intelligence-buddy'
caseStudyText:
  problem: >-
    Conservation and field teams juggle separate tools: one app for species ID,
    another for chat, another for satellite and forest data. The people doing
    fieldwork lose time stitching that context together. EcoSphere puts all
    three on one screen.
  constraint: >-
    A four-person team had one hackathon to build against several live
    third-party APIs (Gemini, NASA, NOAA, eBird, IUCN, SendBird), with no time
    for a custom backend. Species recognition and real-time messaging both had
    to come from existing platforms.
  whatIBuilt: >-
    A Vite and React dashboard. Species identification sends an uploaded photo
    to Google Gemini and adds conservation-status context from public
    biodiversity data. A SendBird chat (create and list channels, add and
    remove members, search messages) handles team coordination. A forest
    monitor shows coverage, loss, and gain; a climate-alerts panel pulls NOAA
    weather data; and a Leaflet map with Recharts area charts displays it all.
    Clerk handles sign-in.
  outcome: >-
    A working conservation dashboard submitted at SolutionHacks 2025 (June
    2025): species ID, team chat, and forest and climate data on one screen,
    built in a weekend.
---
