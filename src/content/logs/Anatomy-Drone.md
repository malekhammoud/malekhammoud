---
# TODO(confirm): did the YOLOv5 detector run live on the Raspberry Pi in flight, or on recorded footage afterwards? The conclusion is worded to cover both until confirmed.
slug: Anatomy-Drone
title: 'Anatomy of an Autonomous Drone, From Battery to Companion Computer'
date: '2025-08-10'
readTime: 4 min read
category: Hardware / Robotics
description: >-
  What each subsystem of a multirotor does, in the order power and data flow
  through it, and why my litter-mapping drone splits the work between a
  Pixhawk and a Raspberry Pi.
tags:
  - Robotics
  - Drones
  - Hardware
  - Pixhawk
  - Computer Vision
featured: true
relatedProject: litter-detection
media:
  - type: image
    src: /images/logs/flight.webp
    width: 720
    height: 720
    alt: Four flight controllers side by side, including a Pixhawk and a DJI N3
    caption: >-
      Flight controllers come in many forms. The Pixhawk (top right) is the
      one on my build.
  - type: image
    src: /images/logs/propeller.webp
    width: 400
    height: 390
    alt: Top-down quadcopter diagram with motors numbered 1 to 4 and arrows showing each propeller's spin direction
    caption: >-
      Diagonal motors spin the same way, so the two pairs cancel each other's
      yaw torque.
  - type: image
    src: /images/logs/gps.webp
    width: 720
    height: 540
    alt: Diagram of three satellites whose ranges intersect at one location on Earth
    caption: >-
      GPS finds position from distances to several satellites (trilateration),
      which is what waypoint missions and return-to-launch rely on.
thumb:
  type: image
  src: /images/logs/flight.webp
  alt: Four flight controllers side by side, including a Pixhawk
---
## Introduction

A multirotor is unstable by design. Nothing in its shape keeps it level; it stays in the air because a microcontroller reads an inertial sensor and adjusts four motor speeds hundreds of times per second. Understanding a drone means understanding that feedback loop and every subsystem feeding it.

Here is the breakdown, roughly in the order power and data flow:

1. [Batteries](#1-batteries)
2. [Propellers](#2-propellers)
3. [Electronic Speed Controllers (ESCs)](#3-electronic-speed-controllers-escs)
4. [Power Distribution (PDB)](#4-power-distribution-pdb)
5. [Flight Controller](#5-flight-controller)
6. [The Companion Computer Split](#6-the-companion-computer-split)
7. [GPS](#7-gps)
8. [IMU & Magnetometer](#8-imu--magnetometer)
9. [Radio Link & Telemetry](#9-radio-link--telemetry)

---

### 1. Batteries

Multirotors run on **lithium polymer (LiPo)** packs: high energy density and high discharge rates.

- **Capacity (mAh)**: total charge stored.
- **C-rating**: the safe continuous discharge multiple. A **1000 mAh, 30C** pack can deliver **30 A** continuously.

```text
max current = capacity (Ah) × C-rating
            = 1.0 Ah × 30
            = 30 A
```

That burst current is what lets a motor spin up fast enough to catch a gust. Voltage sag under load is what quietly shortens flight times, so plan around voltage under load, not resting voltage.

---

### 2. Propellers

A propeller moves air, and lift comes from the pressure difference across the spinning blade. The four rotors don't all spin the same way: diagonal pairs counter-rotate (in the diagram above, **motors 1 and 3** one way, **2 and 4** the other; ArduPilot numbers its motors differently). By Newton's third law every spinning prop pushes a reaction torque back into the frame, and pairing directions cancels the net yaw torque in a hover. Speeding up one pair and slowing the other then yaws the drone without changing altitude.

---

### 3. Electronic Speed Controllers (ESCs)

The ESC sits between logic and muscle. It takes DC battery voltage and switches it into three-phase pulses for a brushless motor, driving MOSFETs at high frequency according to **PWM or DShot** commands from the flight controller. Motor commands arrive hundreds of times per second, so the ESC, prop, and frame all have to respond within a few milliseconds or the attitude loop goes unstable.

---

### 4. Power Distribution (PDB)

The PDB splits battery voltage to each ESC and feeds regulated 5 V or 12 V rails to the flight computer, cameras, and add-ons. On a DIY build, filtered rails matter: motor current spikes can inject enough noise to reset a sensitive device on the same bus.

---

### 5. Flight Controller

The flight controller is the brain. It samples the IMU at **400 Hz to 1 kHz** and runs PID control on roll, pitch, and yaw, updating motor speeds hundreds of times per second. The standard open option is the **Pixhawk** series running **ArduPilot** or **PX4**, which layer waypoint navigation, failsafe return-to-launch, and sensor fusion on top of that stabilization core.

---

### 6. The Companion Computer Split

The most important design decision on my litter-mapping drone was **not** letting the flight controller do everything. The drone needs two very different kinds of computation:

1. **Hard real-time** attitude stabilization at 400 Hz: the Pixhawk's job.
2. **High-level autonomy**: computer vision, GPS waypoint grids, and syncing camera frames to telemetry, which needs a full Linux environment.

So a **Raspberry Pi 4B** joined the build as a companion computer, linked to the Pixhawk over a **hardware UART** and driven with DroneKit and PyMAVLink. The same flight controller plus companion pattern shows up across Pixhawk research drones, hobby autonomy kits, and some commercial platforms. The serial link doesn't need speed; it needs to be dependable, which is why I used a wired UART instead of a USB adapter.

### 7. GPS

GPS gives 3D position (latitude, longitude, altitude) by timing signals from at least four satellites, which enables waypoint grids, geofencing, and position hold. It isn't precise enough to fly close to things: the consumer module on my build held about **±1 metre** in loiter. GPS tells you where you are, not how close you are to something.

### 8. IMU & Magnetometer

The IMU pairs a gyroscope (rotation rate, °/s) with an accelerometer (linear acceleration, m/s²). Fusion filters (extended Kalman, Madgwick) merge the two into one roll, pitch, and yaw estimate. A **magnetometer** adds an absolute compass heading, which corrects the gyro's yaw drift. Waypoint missions depend on that heading.

### 9. Radio Link & Telemetry

The RC link is the pilot's safety tether, but on an autonomous system the downlink also carries telemetry and mission data. 2.4 GHz frequency-hopping links and long-range **ELRS or Crossfire (915 MHz)** offer control latency under 10 ms, and MAVLink telemetry lets a ground station watch the mission live and take over in an emergency.

---

## Conclusion

Every subsystem above exists to give one thing a stable platform: the work the flight controller can't do on its own. On my **Autonomous Litter Detection and Recovery System**, that work was a YOLOv5 detector that found litter in drone footage at **90% accuracy**, with each detection GPS-tagged onto a map for cleanup crews. The flight controller and companion split, more than any single component, is what made that possible.
