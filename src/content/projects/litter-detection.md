---
# TODO(confirm): Pixhawk model (2.4.8 here, "Pixhawk 4" in the Pixhawk log caption). Name it once.
# TODO(confirm): solo or team? The research paper may list co-authors; if so, name Malek's part.
slug: litter-detection
title: 'Drone Litter Mapping System'
subtitle: >-
  An F450 drone that finds litter from the air, GPS-tags it, and puts it on a
  live map.
summary: >-
  An ArduPilot F450 quadcopter with a Raspberry Pi companion that flies GPS
  waypoint surveys, detects litter with YOLOv5 (90% accuracy in outdoor tests),
  and posts every hit to a live litter map. A ROS2 walking robot was designed
  for pickup but never integrated. Written up as a research paper.
category: Hardware / Robotics
year: '2025'
status: RESEARCH
metrics:
  - label: Detection
    value: 90% (YOLOv5)
  - label: Position Hold
    value: ~1 m
  - label: Payload
    value: 500 g, stable
  - label: Data Flow
    value: Drone → Postgres API → Map
badge: Aerial Litter Detection · YOLOv5
featured: true
media:
  - type: video
    poster: /videos/drone.poster.jpg
    sources:
      - src: /videos/drone.webm
        type: video/webm
      - src: /videos/drone.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: A survey flight following GPS waypoints over the test field.
  - type: youtube
    youtubeId: L3JwvKmZ_t4
thumb:
  type: image
  src: /videos/drone.poster.jpg
  alt: Litter-mapping drone
stack:
  - ArduPilot / Pixhawk
  - DroneKit / MAVLink
  - Raspberry Pi 4
  - Python / OpenCV
  - YOLOv5
  - Express + Postgres
  - React Native (Expo) / Leaflet
  - ROS2
links:
  - label: Research Paper (PDF)
    href: /Autonomous_Litter_Detection_and_Recovery_System.pdf
  - label: Drone Anatomy Write-up
    href: /write-ups/Anatomy-Drone
  - label: Pixhawk Integration Write-up
    href: /write-ups/rpi-pixhawk-drone
  - label: Walking Robot
    href: /projects/walking-robot
caseStudyText:
  problem: >-
    Cleanup crews rarely have an accurate map of where litter builds up, so
    effort gets assigned by intuition. Surveying on foot, logging GPS points,
    and turning them into a list can take more hours than the cleanup itself.
    Collection is its own problem: a drone can't land next to litter, because
    rotor wash scatters it.
  constraint: >-
    From 10–15 m up, a soda can is a few pixels among grass, gravel, and
    shadow, and a detection is useless without an accurate ground coordinate.
    On the ground, the recovery robot had to walk rather than roll and stay
    stable; the paper measured it at about 3 cm/s, safe but slow, and a bad gait
    wastes a limited battery.
  whatIBuilt: >-
    An F450 quadcopter with a Pixhawk 2.4.8 running ArduPilot for 400 Hz
    stabilization, and a Raspberry Pi 4 companion computer on a hardware UART
    (57600 baud, /dev/ttyS0). On the Pi, DroneKit and PyMAVLink scripts download
    and fly GPS waypoint missions, arm and take off in GUIDED mode, log
    coordinates, and run detection on camera frames.


    YOLOv5, trained for 4 hours on DJI-captured litter photos, reached
    90% accuracy in the field, with a cheap colour-and-contour fallback for live
    frames. Each detection is posted to a Postgres-backed /api/litter (lat/lng,
    status active or picked_up), and an Expo React Native app shows it on a live
    map. Pickup was meant to be handled by the ROS2 walking robot.
  outcome: >-
    90% detection accuracy in outdoor tests, about 1 m position hold and landing
    accuracy, and 500 g carried with no loss of stability. Survey, detection,
    and mapping work end to end. The walking robot stayed a prototype and was
    never integrated with the drone.
---
