---
# TODO(confirm): the split of work with João Santos. Current copy says Malek built the Express-to-serial bridge and the Pico side.
slug: posture-pal
title: 'Posture Pal: Real-Time Posture Corrector'
subtitle: Slouch detection wired to a mist spray through a web app and a serial bridge.
summary: >-
  A posture corrector built with João Santos: a vision program rates posture,
  an Express bridge turns good or bad into an on/off serial command, and a
  Raspberry Pi Pico fires a mist-spray solenoid when you slouch. A Nuxt web app
  controls it.
category: Hardware / AI
year: '2024'
status: RESEARCH
metrics:
  - label: Feedback
    value: Solenoid mist spray
  - label: Bridge
    value: Express → serial
  - label: Embedded
    value: Raspberry Pi Pico
  - label: Control UI
    value: Nuxt web app
badge: Prototype · Vision + Hardware
featured: false
media:
  - type: video
    poster: /videos/posture.poster.jpg
    sources:
      - src: /videos/posture.webm
        type: video/webm
      - src: /videos/posture.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: Posture Pal detecting a slouch and triggering the mist spray.
thumb:
  type: image
  src: /videos/posture.poster.jpg
  alt: Posture Pal
stack:
  - Python / computer vision
  - Nuxt
  - Express
  - Serial (serialport)
  - Raspberry Pi Pico
links:
  - label: GitHub (João Santos)
    href: 'https://github.com/joaoP-santos/posturepal'
  - label: GitHub (Mirror)
    href: 'https://github.com/malekhammoud/posturepal'
caseStudyText:
  problem: >-
    People slouch at their desks for hours and tune out on-screen reminders.
    The bet: a nudge works when it's physical and immediate, a spray instead of
    a popup.
  constraint: >-
    The vision side and the actuator side are different stacks. Pose detection
    runs where the camera is, the solenoid sits on a microcontroller, and a
    person needs to switch it on and tune it. The pieces had to talk over plain
    serial with one clear signal.
  whatIBuilt: >-
    My part: the Express-to-serial bridge and the Pico side. Built with João
    Santos.


    The system has three layers. A vision program rates posture continuously.
    An Express server exposes POST /posture (app.cjs), receives
    { postureQuality }, and translates it ("Good" sends 'off', anything else
    sends 'on') through the serialport module to a Raspberry Pi Pico program
    that drives the solenoid. A Nuxt web UI sits in front of the bridge and runs
    the workflow. Earlier versions ran dedicated Pico firmware over serial
    before the protocol was simplified to the single on/off message.
  outcome: >-
    A working hardware-in-the-loop prototype: a slouch is detected, the signal
    crosses the wire, the solenoid fires, and the whole thing is controlled from
    a browser.
---
