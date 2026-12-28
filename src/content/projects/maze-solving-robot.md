---
# TODO(confirm): which TVSEF 2023 award (category, placing)?
# TODO(confirm): solo or team?
slug: maze-solving-robot
title: 'Maze Robot: Autonomous Maze-Solving Car'
subtitle: A Raspberry Pi Pico car that maps and solves a maze it has never seen.
summary: >-
  A robot car that solves an unknown maze. A Pygame simulation proves a
  breadth-first search planner, and MicroPython on a Raspberry Pi Pico drives
  the real car with wall-following, self-calibration, and a maze map it builds
  as it goes. Award at TVSEF 2023.
category: Hardware / Robotics
year: '2023'
status: REGIONAL AWARD
metrics:
  - label: Algorithm
    value: BFS + wall following
  - label: Microcontroller
    value: Raspberry Pi Pico
  - label: Simulation
    value: Python / Pygame
  - label: Award
    value: TVSEF 2023
badge: BFS Maze Solver · TVSEF 2023 Award
featured: true
media:
  - type: video
    poster: /videos/maze.poster.jpg
    sources:
      - src: /videos/maze.webm
        type: video/webm
      - src: /videos/maze.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: The car wall-following through a test maze.
thumb:
  type: image
  src: /videos/maze.poster.jpg
  alt: Maze-solving robot car
stack:
  - Raspberry Pi Pico
  - MicroPython
  - Python / Pygame
  - BFS pathfinding
  - Ultrasonic / IR sensors
  - PWM motor control
links:
  - label: GitHub
    href: 'https://github.com/malekhammoud/Real-World-Graph-Theory-Simulation'
caseStudyText:
  problem: >-
    Get through a maze you've never seen with no GPS and no LiDAR. The car has
    to follow the walls, remember every cell it maps, and recover from dead
    ends, using cheap sensors and a microcontroller.
  constraint: >-
    The Pi Pico reads forward, left, right, and down distance sensors that
    bounce unpredictably off angled surfaces. The motors have no encoders, so
    the car can't trust odometry: it has to calibrate how far it rolls and work
    out its position cell by cell from sensor events.
  whatIBuilt: >-
    The algorithm is proven in simulation first. A Pygame program loads a maze
    from a text file, runs a breadth-first search from start to goal, and
    animates the path over a grid, with visited nodes and stack overlays.


    On the Pi Pico, MicroPython runs the same idea in three parts. A
    calibration step times 447 mm of travel to get a per-cell timing constant.
    A wall-following loop drives the maze with the four sensors and recovers
    from dead ends (buzz, then reverse). A mapping routine builds the maze in
    memory, growing the grid as the car enters new rows and columns.
  outcome: >-
    Autonomous exploration, dead-end recovery, and solved-maze runs on real
    hardware, backed by a simulation that proved the algorithm first. It won an
    award at TVSEF 2023.
---
