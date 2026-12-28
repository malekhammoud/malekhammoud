---
# TODO(confirm): confirm the Pixhawk model (the project page and the paper's materials list say Pixhawk 2.4.8), then name it once in the body.
# TODO(confirm): confirm the 3D-printed vibration-isolated Pi mount existed on this build; the paper mentions no gimbal and no mount.
slug: rpi-pixhawk-drone
title: 'Raspberry Pi Meets Pixhawk: Wiring a Companion Computer for Autonomy'
date: '2024-10-13'
readTime: 3 min read
category: Hardware / Robotics
description: >-
  How I split an F450 drone between a Pixhawk for flight control and a
  Raspberry Pi for autonomy, linked them over a hardware UART with DroneKit,
  and what the load and GPS tests measured.
tags:
  - DroneKit
  - Pixhawk
  - Raspberry Pi
  - Python
  - MAVLink
  - Robotics
featured: false
relatedProject: litter-detection
media:
  - type: image
    src: /images/logs/flight.webp
    width: 720
    height: 720
    alt: Four flight controllers side by side, including a Pixhawk and a DJI N3
    caption: The Pixhawk (top right) handles flight; the Raspberry Pi handles everything else.
  - type: image
    src: /images/logs/gps.webp
    width: 720
    height: 540
    alt: Diagram of three satellites whose ranges intersect at one location on Earth
    caption: GPS position from satellite ranges. On this build it held about 1 metre in loiter.
thumb:
  type: video
  poster: /videos/drone.poster.jpg
  sources:
    - src: /videos/drone.webm
      type: video/webm
    - src: /videos/drone.mp4
      type: video/mp4
  alt: The F450 drone in flight
---
## Dividing the work

An autonomous drone is two computers that must not fight each other:

1. **Hard real-time stabilization**: 400 Hz IMU attitude corrections, PID loops, ESC commands. This belongs to the **Pixhawk** running ArduPilot. A glitch here is a crash.
2. **High-level autonomy**: computer vision, waypoint generation, sensor recording. This belongs to a **Raspberry Pi 4B** companion computer, where a full Linux environment is worth more than milliseconds.

The rest of the build is about keeping those two halves in sync.

## Why a hardware UART

USB adapters are convenient and fragile: latency under load, and connectors that work loose from vibration. The sturdier option is a **hardware UART** between the Pi's GPIO pins (TX/RX) and the Pixhawk's **TELEM2** port: no hub, no driver, just a crossed serial link.

```text
[Raspberry Pi 4B (GPIO 14 TX · GPIO 15 RX)]
        │            UART @ 57600 baud
        ▼
[Pixhawk TELEM2 (RX · TX · GND)]
```

57600 baud is enough for waypoint traffic and heartbeat messages.

## DroneKit: waypoints from Python

With the UART up, the Pi owns the mission. DroneKit and PyMAVLink give the companion computer a plain Python API over MAVLink:

```python
from dronekit import connect, Command, VehicleMode
from pymavlink import mavutil

vehicle = connect('/dev/ttyS0', baud=57600, wait_ready=True)

def upload_waypoint_mission(waypoints):
    cmds = vehicle.commands
    cmds.clear()
    for wp in waypoints:
        cmds.add(Command(
            0, 0, 0,
            mavutil.mavlink.MAV_FRAME_GLOBAL_RELATIVE_ALT,
            mavutil.mavlink.MAV_CMD_NAV_WAYPOINT,
            0, 0, 0, 0, 0, 0,
            wp['lat'], wp['lon'], wp['alt']
        ))
    cmds.upload()
```

This split is what makes vision missions workable: the Pi plans and flies a GPS grid, the Pixhawk carries the real-time load, and both see the same mission state.

## Vibration is a sensor problem

Motor vibration shakes more than the frame. On a camera drone it causes rolling-shutter artifacts and blur that wreck frame-level detection. The fix was a custom **3D-printed vibration-isolated mount** for the Pi and its UART wiring: a small mechanical detail with a large effect on detection quality downstream.

## Measured results

I tested indoors first, then outdoors with loads hung from the drone on lines of different lengths:

| Line length | 250 g | 500 g |
| :--- | :--- | :--- |
| 0.2 m | Minimal oscillation | Minimal oscillation |
| 2 m | Manageable | Not tested |
| 4 m | Too much | Not tested |

- **Payload**: **500 g** on a short line with minimal oscillation. I stopped testing there to protect the motors. A spec sheet is a promise, and pushing past it in field tests is how you burn hardware.
- **GPS**: loiter and landing held to about **±1 metre** on average, enough to tag litter coordinates. Cheap GPS gets underestimated; for a "where is the problem" mission it's enough.
- **Where it went**: this F450, Pixhawk, and Pi stack became the aerial half of my **Autonomous Litter Detection and Recovery System** research project.

Nothing about waypoint autonomy is exotic. The hours go into wiring, mounting, and testing the boring layers, so the companion computer is free for the part that matters: knowing what to look for.
