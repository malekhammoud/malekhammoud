---
# TODO(confirm): the Modrinth vs CurseForge download split, and add a CurseForge link if the mod is listed there.
slug: minecraft-flight-mod
title: 'PlaneCraft: Flight Physics for Minecraft'
subtitle: A Minecraft Fabric mod with planes that take off, stall, and land on their own physics.
summary: >-
  A Minecraft Fabric mod that makes planes lift off, stall, and glide using a
  custom server-side speed model with throttle, drag, graded landings, and
  speed saved across sessions. 1,200+ downloads across Modrinth and CurseForge.
category: Games / Physics
year: '2025'
status: OPEN SOURCE
metrics:
  - label: Downloads
    value: 1,200+ (Modrinth + CurseForge)
  - label: Physics Model
    value: Speed-based lift and stall
  - label: Mod Loader
    value: Fabric (Java)
  - label: Game Version
    value: Minecraft 1.20.2
badge: 1,200+ Downloads · Fabric Mod
featured: false
media:
  - type: video
    poster: /videos/plane.poster.jpg
    sources:
      - src: /videos/plane.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: A PlaneCraft flight showing takeoff, throttle, and drag in Minecraft.
thumb:
  type: image
  src: /videos/plane.poster.jpg
  alt: PlaneCraft plane in flight
stack:
  - Java 21
  - Fabric API
  - Minecraft modding
  - Entity tick loop
links:
  - label: Modrinth
    href: 'https://modrinth.com/mod/planecraft'
  - label: YouTube Demo
    href: 'https://www.youtube.com/watch?v=XpVNSnGqamM'
  - label: GitHub
    href: 'https://github.com/malekhammoud/PlaneCraft'
  - label: Engineering Write-up
    href: /write-ups/minecraft-flight-mod
caseStudyText:
  problem: >-
    Minecraft has no aerodynamics. Entities either fall or float, so nothing
    flies because of its speed. A plane that takes off, stalls, and lands means
    writing a flight model inside the game's own simulation: a server-side
    entity ticked 20 times a second.
  constraint: >-
    Physics runs inside Minecraft's fixed 20-tick-per-second server loop, with
    no 60 FPS loop to borrow. Multiplayer adds a second problem: the client
    predicts the plane while the server stays authoritative, so any
    disagreement shows up as stutter or teleporting. The model had to be a
    single value (speed) that both sides integrate the same way.
  whatIBuilt: >-
    A custom PlaneEntity replaces vanilla gravity with a speed model. Throttle
    (W) builds speed against air and ground drag; lift engages once speed
    crosses a takeoff threshold, and the plane sinks faster below a stall
    threshold. A/D yaws at 2.8° per tick and mouse pitch eases toward ±45°.


    Ground acceleration is checked against actual displacement, so speed only
    builds when the plane moves; landings are graded by impact velocity, and riders
    get Slow Falling and Resistance while mounted so they don't take phantom fall
    damage. Speed is saved to NBT, so it persists across saves.
  outcome: >-
    1,200+ downloads across Modrinth and CurseForge for a flyable plane with
    lift, stall, and throttle, running entirely inside Minecraft's server
    simulation.
---
