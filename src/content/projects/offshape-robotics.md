---
# TODO(confirm): Malek co-created this site. Who with, and which part was his?
# TODO(confirm): which competition season(s) did the site serve?
slug: offshape-robotics
title: 'OffShape Robotics: Team Website'
subtitle: The website for the OffShape high school robotics team, built in SvelteKit.
summary: >-
  A SvelteKit site for the OffShape high school robotics team: pre-rendered
  About, History, Sponsors, and Contact pages, a custom design, and a structure
  future team members can update. The team's web presence through the season.
category: Full-Stack / Web
year: '2024'
status: PRODUCTION
metrics:
  - label: Client
    value: OffShape Robotics
  - label: Pages
    value: About · History · Sponsors · Contact
  - label: Rendering
    value: Pre-rendered static
  - label: Hosting
    value: Vercel
badge: Robotics Team Website
featured: false
media:
  - type: video
    poster: /videos/offshape.poster.jpg
    sources:
      - src: /videos/offshape.webm
        type: video/webm
      - src: /videos/offshape.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: A walkthrough of the OffShape team website.
thumb:
  type: image
  src: /videos/offshape.poster.jpg
  alt: OffShape Robotics website
stack:
  - SvelteKit
  - JavaScript
  - Tailwind CSS / Flowbite
  - Vercel
links:
  - label: Team Website
    href: 'https://offshape.vercel.app/'
caseStudyText:
  problem: >-
    A high school robotics team needs a credible website to attract sponsors
    and show its robots and competition history. Most team sites are folders of
    hand-written HTML that nobody can maintain, and they die the season after
    they're built.
  constraint: >-
    The pages sponsors look at (who we are, competition history, sponsors,
    contact) had to load fast during a sponsor call and be easy enough to edit
    that a future leadership team, not the original developers, could keep the
    site alive.
  whatIBuilt: >-
    A SvelteKit site with a custom responsive design, one route each for About,
    History, Sponsors, and Contact, and a Tailwind and Flowbite component layer.
    SvelteKit pre-renders the pages as static HTML, so the site loads quickly on
    a weak venue connection, and updating a season means editing one .svelte
    file, not rebuilding a template. Deployed to Vercel on every push.
  outcome: >-
    The team's official website through the competition season, fast to load
    and easy to update.
---
