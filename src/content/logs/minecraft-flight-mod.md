---
slug: minecraft-flight-mod
title: "PlaneCraft: Flight Physics Inside Minecraft's 20-Tick Loop"
date: '2025-06-10'
readTime: 3 min read
category: Games / Physics
description: >-
  A Fabric mod where a plane flies because of its speed, not a flag: throttle,
  drag, lift, and stall in a few constants that run inside Minecraft's fixed
  20-tick simulation, plus graded landings and speed that survives a save.
  1,200+ downloads.
tags:
  - Java
  - Physics
  - Aerodynamics
  - Minecraft
  - Fabric
featured: false
relatedProject: minecraft-flight-mod
media:
  - type: video
    poster: /videos/plane-loop.poster.jpg
    sources:
      - src: /videos/plane-loop.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    alt: PlaneCraft gameplay, crafting the plane and then flying it with a HUD showing speed, takeoff, and stall values
    caption: >-
      Crafting the plane, then flying it. The HUD shows speed against the 0.75
      takeoff and 0.60 stall thresholds.
thumb:
  type: video
  poster: /videos/plane-loop.poster.jpg
  sources:
    - src: /videos/plane-loop.mp4
      type: video/mp4
  alt: PlaneCraft gameplay in Minecraft
---
## Physics in a voxel world

Minecraft has no aerodynamics: entities fall or float, and nothing flies because of how fast it's going. Flight mods usually fake it by switching vanilla gravity off. PlaneCraft is my attempt at flight physics as a Fabric mod: a plane whose behaviour comes out of a small set of constants instead of a canned "is flying" flag.

It shipped for Minecraft 1.20.2 on Fabric and picked up 1,200+ downloads across Modrinth and CurseForge.

## The constraint: 20 ticks per second

Minecraft simulates the world at a fixed **20 ticks per second**, not 60. Each tick is a coarse 50 ms step, shared with the rest of the world simulation. That favours a model simple enough to integrate by hand, one tick at a time, over a full aerodynamic solver.

## The model: one scalar, two thresholds

`PlaneEntity.tick()` runs a speed-state model. Speed is the single source of truth, updated every tick from throttle and drag:

```text
MAX_SPEED         1.8    (blocks/tick, 20 tps)
ACCELERATION      0.025  (W)
BRAKE_FORCE       0.06   (S)
AIR_DECELERATION  0.008  · GROUND 0.025
TAKEOFF_THRESHOLD 0.75   → lift engages above this
STALL_THRESHOLD   0.60   → extra descent below this
LIFT_COEFFICIENT  0.035  → lift per unit of speed over threshold
GRAVITY_PULL      0.045  → the plane's own gravity
```

Lift isn't a full aerodynamic force. Air density and wing area are constants in Minecraft, so the one variable that matters is **speed relative to a threshold**: below takeoff speed, no lift; above it, `(speed − TAKEOFF) × LIFT`. Stall is the mirror image: below stall speed a descent term grows as speed drops, so slow planes sink hard. Two thresholds capture what players feel, with nothing left over to mis-tune.

Ground handling uses a similar check: acceleration is validated against the plane's displacement along its heading (a dot product), so pushing into a wall never builds speed. That also keeps client and server in agreement online, where the client predicts and the server decides.

## Controls

- **W/S** drive throttle and brake.
- **A/D** yaw at 2.8° per tick: direct enough to steer, calm enough to hold a line.
- **Mouse** sets a target pitch that the plane eases toward by 0.1 per tick (clamped to ±45°). That easing is what makes the nose feel heavy.

`PlaneItem` is a deliberate hack: right-click gives a velocity boost with a 20-tick cooldown and 250 durability, while `useOnBlock` spawns the plane and consumes the item in survival.

## Landing: graded by impact

Fall damage is the bug that ruins any vehicle mod. The entity resets each passenger's `fallDistance` continuously and gives riders Slow Falling and Resistance V while airborne, clears both on dismount, and queues one cancelled fall per player so getting out is never punished. Landings are graded by vertical impact speed:

```text
|v_y| < 0.35   → nothing
0.35–0.55      → soft, no damage
0.55–1.0       → moderate (×4)
> 1.0          → hard (extra ×8, cap 10)
```

## Speed that survives a save

`currentSpeed` is saved to NBT per entity, so a plane you parked still has its speed when you come back. It's a small touch that makes it feel like a vehicle instead of a spawned prop.

## What's worth stealing

**Pick state that makes the physics legible.** A general aerodynamic solver would have looked more impressive and played worse. One scalar and two thresholds made the plane learnable in seconds and debuggable in minutes.
