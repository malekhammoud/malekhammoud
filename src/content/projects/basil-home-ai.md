---
# TODO(confirm): Malek's role at Basil after the hackathon (founder, co-founder, contributor?).
slug: basil-home-ai
title: 'Basil Home AI: Smart Fridge Inventory'
subtitle: >-
  A Raspberry Pi camera on QNX that spots groceries and suggests recipes for
  whatever expires first.
summary: >-
  Built as FridgeMind by a team of four at Hack the 6ix 2025: a QNX Raspberry Pi
  camera node, a custom YOLOv5 grocery detector, a FastAPI inventory that ranks
  food by expiry, and Gemini recipes. Won Deloitte's Best Use of AI for Green.
  Later grew into Basil.
category: Hardware / AI
year: '2025'
status: HACKATHON WINNER
metrics:
  - label: Team
    value: 4 people, ~36 h
  - label: OS
    value: QNX RTOS
  - label: Vision
    value: Custom YOLOv5
  - label: Award
    value: Deloitte Best Use of AI for Green
badge: Hack the 6ix 2025 · Deloitte Best Use of AI for Green
featured: true
media:
  - type: video
    poster: /videos/basil.poster.jpg
    sources:
      - src: /videos/basil.webm
        type: video/webm
      - src: /videos/basil.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: The fridge camera pipeline detecting groceries in real time.
thumb:
  type: image
  src: /videos/basil.poster.jpg
  alt: Basil Home AI
stack:
  - QNX RTOS
  - Raspberry Pi
  - Python
  - YOLOv5
  - FastAPI
  - Gemini API
  - React Native (Expo)
  - AssemblyAI
links:
  - label: Basil Website
    href: 'https://basilhome.ca/'
  - label: Devpost
    href: 'https://devpost.com/software/fridge-mind'
  - label: Technical Write-up
    href: /write-ups/basil-home-ai
caseStudyText:
  problem: >-
    Household food waste is a visibility problem. Groceries get pushed to the
    back of the fridge and expire before anyone cooks them. A smart fridge
    usually means a $2,500+ appliance, and the households that waste the most
    (overworked families, seniors) can't justify one. Our pitch used national
    figures: 58% of Canadian food wasted, $1,300+ a year per household.
  constraint: >-
    Capturing images inside a fridge needs an OS that starts fast and runs
    camera work on a predictable schedule; desktop Linux boots slowly and
    stutters. And four people with different stacks had about 36 hours to join a
    camera node, a vision model, a backend, and a mobile app in a framework most
    of us barely knew.
  whatIBuilt: >-
    My part: I set up BlackBerry QNX RTOS on the Raspberry Pi as the fridge's
    controller, with networking and a lightweight server so the camera streamed
    out of the appliance in real time.


    The team trained a custom YOLOv5 model on 300+ hand-curated food images, and
    the vision script (torch.hub, ~0.8 confidence) counted grocery classes per
    frame. A FastAPI backend held inventory state and tagged how soon each item
    expires, sorting the fridge into Use Today, This Week, and Later. Gemini
    drafted recipes from the soonest-expiring items, and an Expo app with
    AssemblyAI voice made it hands-free.
  outcome: >-
    Won Deloitte's Best Use of AI for Green at Hack the 6ix 2025 with a live
    demo from fridge camera to inventory to recipes. The same core later became
    Basil's Android app and FastAPI backend.
---
