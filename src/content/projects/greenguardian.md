---
# TODO(confirm): how were non-flowering classes (crabgrass, clover) aimed? Replace the colour-stage sentence if there is a real answer.
# TODO(confirm): solo project or team? If team, name Malek's part.
slug: greenguardian
title: 'GreenGuardian: Autonomous Weed-Spraying Rover'
subtitle: >-
  A Raspberry Pi rover that drives a field, finds weeds by vision, and sprays
  only them.
summary: >-
  A low-cost precision-spraying rover: an on-device TensorFlow Lite weed
  classifier finds weeds, a colour stage aims the spray, and a Pi Pico drives
  the wheels and solenoid. 94% detection precision and about 90% less herbicide
  than broadcast spraying. Bronze medal, Canada-Wide Science Fair 2024.
category: Hardware / Robotics
year: '2024'
status: NATIONAL AWARD
metrics:
  - label: Detection Precision
    value: 94%
  - label: Herbicide Cut
    value: ~90% vs broadcast
  - label: On-Device
    value: TFLite + HSV
  - label: Award
    value: CWSF 2024 Bronze
badge: 94% Detection Precision · CWSF 2024 Bronze
featured: true
media:
  - type: image
    src: /images/projects/green.webp
    width: 625
    height: 500
    alt: The GreenGuardian rover prototype outdoors
    caption: The GreenGuardian rover on test terrain.
  - type: image
    src: /images/photos/IMG_0920.webp
    width: 800
    height: 1067
    alt: GreenGuardian project board at the Canada-Wide Science Fair
    caption: The project board at the 2024 Canada-Wide Science Fair in Ottawa.
  - type: youtube
    youtubeId: oWvfxRrFsdk
thumb:
  type: image
  src: /images/projects/green.webp
  alt: GreenGuardian rover
stack:
  - Python
  - OpenCV
  - TensorFlow Lite
  - Raspberry Pi 4
  - Raspberry Pi Pico
  - Serial / UART
  - HMC5883L magnetometer
links:
  - label: ProjectBoard Poster
    href: >-
      https://partner.projectboard.world/ysc/project/greenguardian-automated-weed-detection-and-elimination
  - label: Engineering Write-up
    href: /write-ups/GreenGuardian
  - label: GitHub
    href: >-
      https://github.com/malekhammoud/GreenGuardian-Automated-Weed-Detection-and-Elimination
caseStudyText:
  problem: >-
    Broadcast herbicide is cheap to apply and hard on the environment: over 90%
    of what a boom sprays lands on soil and healthy crop instead of the weed,
    polluting groundwater and speeding up herbicide resistance. Commercial
    precision sprayers and weeding rigs cost hundreds of thousands of dollars.
  constraint: >-
    It had to fit a hobby budget and survive a field: light that swings between
    harsh sun and shadow, rough uneven soil, and a compute budget of one
    Raspberry Pi 4 (running an int8 TensorFlow Lite model) plus a Raspberry Pi
    Pico for the real-time actuator loop. Spray position had to come from cheap
    hardware, not an RTK GPS receiver.
  whatIBuilt: >-
    Three drive iterations ended on two independent high-torque rear motors with
    skid steering (zero-radius turns), driven by the Pico over 2 Mb/s serial.


    Sensing runs in two stages. First, a custom TFLite classifier trained on
    five weed classes (dandelion, crabgrass, blowball, clover, plantain) scans a
    wide 2304×700 strip at 0.25 confidence. Second, an HSV threshold finds the
    yellow flower's bounding box and converts it to image coordinates, so the
    actuator gets an exact (x, y), not just "a weed here". The colour stage
    targets yellow blooms, so it works best on flowering weeds like dandelions.


    An HMC5883L magnetometer holds heading so the rover turns 180° at the end of
    a row and drives the next one. The Pico pulses the 12 V solenoid for about
    0.15 s, only when the spray point is centred over the weed.
  outcome: >-
    94% weed detection precision, about 90% less herbicide sprayed than
    broadcast spraying, and a bronze medal at the 2024 Canada-Wide Science Fair
    in Ottawa.
---
