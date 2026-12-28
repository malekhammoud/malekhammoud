---
# TODO(confirm): was the TensorFlow Lite model an object detector or an image classifier? The body now just says "model"; name it once confirmed.
# TODO(confirm): the CWSF board says "95% less herbicides"; this log says about 90%. Which number is right?
# TODO(confirm): the yellow-bloom stage aims at flowers. How were non-flowering weeds (crabgrass, clover, plantain) aimed?
slug: greenguardian
title: 'GreenGuardian: A Rover That Sprays Only the Weeds'
date: '2024-05-23'
readTime: 3 min read
category: Hardware / Robotics
description: >-
  A Raspberry Pi 4 rover that spots weeds with a TensorFlow Lite model, aims
  with an HSV colour mask, and pulses a nozzle only when a weed is centred
  below it. 94% detection precision, about 90% less herbicide, Bronze at CWSF
  2024.
tags:
  - Computer Vision
  - TensorFlow Lite
  - Edge AI
  - Robotics
  - CWSF
  - Raspberry Pi
featured: true
relatedProject: greenguardian
media:
  - type: image
    src: /images/photos/IMG_0920.webp
    width: 800
    height: 1067
    alt: GreenGuardian presentation board at the Canada-Wide Science Fair, with the rover on the table in front
    caption: 'Canada-Wide Science Fair 2024, where GreenGuardian won Bronze.'
  - type: image
    src: /images/logs/greenguardian.webp
    width: 625
    height: 500
    alt: The GreenGuardian rover on grass, with an orange spray arm and exposed wiring on a wooden deck
    caption: The field prototype.
thumb:
  type: image
  src: /images/projects/green.webp
  alt: The GreenGuardian rover on grass
---
## The problem with broadcast spraying

Broadcast herbicide is the default because it's simple: blanket the field and accept that well over 90% of the chemical never touches a weed. The costs show up over years: groundwater contamination, degraded soil, and herbicide-resistant weeds that need harsher mixes. Precision sprayers fix this, but commercial rigs cost hundreds of thousands of dollars, so small farms are stuck choosing between economics and ecology.

GreenGuardian is the budget middle path: a rover that spots a weed with a downward camera, drives over it, and pulses a nozzle for about 0.15 s, only when the weed is centred.

## Three chassis iterations

Grass and bumps swallow small robots, so the drive system took three tries:

```text
Iteration 1: Salvaged toy DC motors + servo steering
  → Not enough torque. Bogged down in the first patch of grass.

Iteration 2: 3D-printed rack-and-pinion front steering
  → High friction on rough soil. The steering servo stripped under load.

Iteration 3: Two independent high-torque rear motors + skid steering
  → Turns 360° on the spot, climbs bumps, survives.
```

The final chassis pairs a Raspberry Pi 4 (vision) with a Raspberry Pi Pico (motors and nozzle) over a fast serial line, so the real-time actuator loop never waits on the vision process.

## The two-stage vision pipeline

GreenGuardian splits recognising a weed from aiming at it:

```text
[Wide downward strip camera, 2304×700]
        │
        ▼
[TensorFlow Lite weed model]         → "a weed" (dandelion, crabgrass,
        │                              clover, plantain, blowballs)
        ▼
[HSV yellow-bloom mask]              → bounding box → normalized (x, y)
        │
        ▼
[Serial → Pi Pico → solenoid pulse]  → spray ONLY when centred
```

### Stage 1: recognise with TensorFlow Lite

The model is an int8-quantized **TensorFlow Lite** network trained on a labelled weed dataset, running at a 0.25 confidence threshold on the Pi 4's CPU. Quantization is what makes it fit: full-precision weights blow through a single-board CPU's frame budget, while int8 keeps it responsive with a negligible precision hit.

### Stage 2: aim with HSV

The class comes from the network; the position comes from colour. A yellow dandelion bloom is far easier to pin down in HSV than in the model's output, so the pipeline thresholds the frame for that yellow range and takes the mask's bounding box, normalized to the frame:

```python
hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
mask = cv2.inRange(hsv, (26, 160, 212), (30, 247, 255))
x, y, w, h = cv2.boundingRect(mask)
H, W = frame.shape[:2]
# → [x/W, y/H, (x+w)/W, (y+h)/H] for the actuator mapper
```

A cheap sanity check runs first: if the frame's average colour isn't mostly green, the rover has left the crop (or the camera is blocked), and the loop skips spraying. One line of code prevents a lot of wasted spray.

## The control half

The Pi sends commands to the Pico over `/dev/ttyACM0` at 2 Mb/s. The Pico firmware drives both motors (differential speed for turns) and the spray solenoid. An **HMC5883L magnetometer** on the Pi gives absolute heading, so at the end of a row the rover reads its heading, turns a computed 180°, and drives the next row on the same compass line instead of drifting off it by dead reckoning.

## What the field trials showed

- **94% weed detection precision** in changing outdoor light.
- **About 90% less spray** than broadcast: the core claim, measured.
- **Bronze Medal**, Canada-Wide Science Fair 2024, Ottawa.

The lesson I took from it: cheap precision agriculture is a software problem. When detection and aiming run on a $35 computer and a $5 microcontroller, the hardware argument against spot spraying goes away.

Full project: [CWSF ProjectBoard](https://partner.projectboard.world/ysc/project/greenguardian-automated-weed-detection-and-elimination).
