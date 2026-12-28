---
# TODO(confirm): solo build or team? If team, who, and which part was Malek's?
# TODO(confirm): which DoraHacks hackathon (name and date)?
slug: ecoscout
title: 'EcoScout: Community Litter Map'
subtitle: Click the map to report litter, store it in SQLite, and track it until it's cleaned.
summary: >-
  A full-stack litter-reporting app: click a Google Maps canvas to drop a
  litter point, an Express and SQLite backend stores it, and a dashboard lists
  every report and marks it cleaned. Built at a DoraHacks hackathon.
category: Full-Stack / Web
year: '2024'
status: HACKATHON PROJECT
metrics:
  - label: Frontend
    value: React + Vite
  - label: Backend
    value: Express + SQLite
  - label: Map
    value: Google Maps JS API
  - label: Refresh
    value: Every 60 s
badge: Hackathon Build · Litter Reporting Map
featured: false
media:
  - type: image
    src: /images/projects/ecosoute.webp
    width: 500
    height: 391
    alt: EcoScout map with litter markers and the report list
    caption: The EcoScout map and community report list.
thumb:
  type: image
  src: /images/projects/ecosoute.webp
  alt: EcoScout
stack:
  - React
  - Vite
  - Express
  - SQLite
  - Google Maps JS API
  - Tailwind CSS
links:
  - label: GitHub
    href: 'https://github.com/malekhammoud/EcoScout'
  - label: DoraHacks Submission
    href: 'https://dorahacks.io/buidl/17828'
caseStudyText:
  problem: >-
    Cleanup crews don't know where the litter is. They re-clean the easy spots
    and miss the rest, because reports are scattered across threads nobody can
    query. They need one map where anyone, person or drone, can drop a point.
  constraint: >-
    It had to work end to end within a hackathon and run without anyone
    operating cloud infrastructure: a database, an API, and a map a
    non-technical organizer can use.
  whatIBuilt: >-
    An Express server wraps a local SQLite database with three routes: GET
    /markers returns the litter list, POST /ADD inserts a report from lat/lng
    and a description, and POST /REMOVE deletes a cleaned site. The React and
    Vite client embeds a Google Maps canvas. Clicking the map posts a marker to
    /ADD, and a dashboard table lists every report, refreshing every 60 seconds
    so the map and the data stay in sync.
  outcome: >-
    A working reporting loop (click the map, store the point, see it in the
    list), submitted to DoraHacks. The same data pattern later became the
    Postgres-backed litter map in the Drone Litter Mapping System.
---
