---
# TODO(confirm): was the event or only the app launch cancelled?
# TODO(confirm): the copy mentions "the team". Who built it with Malek, and which part was his?
slug: ontario-deca
title: 'Ontario DECA: Delegate Companion App'
subtitle: An Expo companion app for delegates at the Ontario DECA provincial competition.
summary: >-
  A React Native (Expo) app for Ontario DECA Provincials with sign-in, event
  schedules, venue maps, a QR check-in scanner, resources, and notifications.
  Feature-complete, then archived before launch.
category: Full-Stack / Mobile
year: '2025'
status: ARCHIVED
metrics:
  - label: Platform
    value: iOS / Android (Expo)
  - label: Auth
    value: Clerk
  - label: Tabs
    value: Home · Schedule · Maps · More
  - label: Offline
    value: Cached schedules + maps
badge: Mobile App · Archived Before Launch
featured: false
media:
  - type: video
    poster: /videos/deca.poster.jpg
    sources:
      - src: /videos/deca.webm
        type: video/webm
      - src: /videos/deca.mp4
        type: video/mp4
    ratio: 'aspect-[9/16]'
    caption: App walkthrough showing the event schedule and venue maps.
thumb:
  type: image
  src: /videos/deca.poster.jpg
  alt: Ontario DECA app
stack:
  - React Native
  - Expo / Expo Router
  - TypeScript
  - Clerk
  - AsyncStorage
  - react-native-maps
  - NativeWind
links:
  - label: GitHub
    href: 'https://github.com/malekhammoud/ontario-deca'
caseStudyText:
  problem: >-
    At an event the size of Ontario DECA, high school delegates miss schedule
    changes, get lost in a large convention centre, and juggle separate apps for
    QR check-ins, resources, and notifications. The event had no official
    companion app.
  constraint: >-
    Cell service in a convention centre is unreliable, so schedules and venue
    maps had to work offline. Sign-in had to be quick, and the map couldn't
    depend on a signal, or delegates would delete the app. Every feature also
    had to fit Expo Router's file-based tabs so the team could ship without
    custom build config.
  whatIBuilt: >-
    An Expo app split into (auth) and (tabs) route groups. Clerk handles
    student and adviser sign-up, sign-in, and password reset. Four tabs: Home
    (upcoming events and a QR scanner for session check-ins), Schedule (events
    filtered by category: business, marketing, finance, hospitality), Maps
    (interactive venue maps with react-native-maps and a web fallback), and More
    (profile, awards schedule, and settings for notifications, appearance, and
    language).


    AsyncStorage caches schedule and map data so the core works with no signal.
    A development Node server and a PostgreSQL-backed version let the team build
    against the event API.
  outcome: >-
    A feature-complete companion app for Ontario DECA Provincials. The launch
    was cancelled and the app archived before release.
---
