---
# TODO(confirm): were there 8 servos or 10? If 10, update the count here and in the walking-robot log.
# TODO(confirm): what do the steppers physically move on this legged robot, and how many are there (metric says 4)?
slug: walking-robot
title: 'ROS2 Quadruped: Gaits Recorded From a GUI'
subtitle: >-
  A four-legged walking robot on ROS2 Humble whose gaits are recorded and played
  back from a joint-control GUI.
summary: >-
  A Raspberry Pi walking robot run by two ROS2 packages: a hardware controller
  for its steppers and eight leg servos, and a Tkinter GUI that draws the robot
  from forward kinematics, lets you drag joints, and records gaits for
  playback. Designed as the pickup half of the drone litter system.
category: Hardware / Robotics
year: '2025'
status: RESEARCH
metrics:
  - label: Actuators
    value: 4 steppers + 8 servos
  - label: Framework
    value: ROS2 Humble (rclpy)
  - label: Interface
    value: Tkinter joint GUI
  - label: Control Flow
    value: GUI → robot_command topic → GPIO
badge: ROS2 Walking Robot · Forward Kinematics
featured: false
media:
  - type: video
    poster: /videos/articles/guiwalk.poster.jpg
    sources:
      - src: /videos/articles/guiwalk.webm
        type: video/webm
      - src: /videos/articles/guiwalk.mp4
        type: video/mp4
    ratio: 'aspect-[4/3]'
    caption: The joint-control GUI computing leg positions live while a gait plays.
  - type: video
    sources:
      - src: /videos/walking_robo.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: The walking robot moving on its steppers and eight leg servos.
  - type: image
    src: /images/logs/gui.png
    width: 987
    height: 711
    alt: Joint-control GUI with per-joint sliders and a live drawing of the robot
    caption: >-
      The joint-control GUI: per-joint sliders, drag-to-move joints, and a live
      view of the robot.
thumb:
  type: image
  src: /videos/articles/guiwalk.poster.jpg
  alt: Walking robot joint-control GUI
stack:
  - ROS2 Humble
  - Python / rclpy
  - RPi.GPIO
  - Tkinter
  - Stepper motor control
  - Forward kinematics
links:
  - label: Robotics Systems Write-up
    href: /write-ups/walking-robot
  - label: GitHub
    href: >-
      https://github.com/malekhammoud/Autonomous-Litter-Detection-System/tree/main/walking-robot
  - label: Drone Litter Mapping System
    href: /projects/litter-detection
caseStudyText:
  problem: >-
    The litter system needed a ground robot small enough to be lowered near a
    target, with independent motion in each leg and enough precision to tune by
    hand. Writing gaits as hard-coded angle arrays in
    firmware makes every mechanical adjustment a rebuild, so a robot built that
    way can't be tuned on the bench.
  constraint: >-
    Two kinds of motor share the work: steppers handle coarse locomotion and
    eight servos move the four legs. Everything had to run on one Raspberry Pi,
    respond in real time, and be tunable without recompiling, because a walking
    gait comes from trial and adjustment more than from a formula.
  whatIBuilt: >-
    Two ROS2 Humble packages split the problem. robot_controller owns the
    hardware: a topic with a small text protocol ('L'/'R' rotate a stepper 512
    steps, 'S1:90' moves one servo, "A 90;B 45;…" moves several at once) mapped
    onto RPi.GPIO, which drives the 4-wire stepper sequence and eight 50 Hz
    servo channels. When RPi.GPIO is missing it falls back to simulation, so
    the logic can be developed before any wiring.


    robot_interface is the GUI: a Tkinter app that draws the robot live by
    solving forward kinematics (leg angle to knee to foot, with a debug overlay
    of reference lines), lets you drag joints or fine-tune sliders, and records
    a stream of joint frames to play back as a repeating gait. The packages talk
    only through the topic, so the GUI can run on a laptop while the controller
    runs on the Pi.
  outcome: >-
    A walking robot whose gait is data, not code: record a pose slowly, play it
    back smoothly, then drag one joint to fix one leg. It walked, but it stayed
    a prototype and was never integrated with the drone.
---
