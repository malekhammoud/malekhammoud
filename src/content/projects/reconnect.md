---
# TODO(confirm): solo or team build, and was it for a course?
slug: reconnect
title: 'Reconnect: Arcade Circuit Survival Game'
subtitle: A top-down Java arcade game where you repair a broken computer's circuits.
summary: >-
  A top-down Java arcade game on a tile grid: collect material chips and repair
  circuit gates while two kinds of enemy, a simple chaser and a BFS
  pathfinder, hunt you. Includes a minimap, power-ups, fake gates, sound, and
  high scores.
category: Games / Physics
year: '2025'
status: OPEN SOURCE
metrics:
  - label: Engine
    value: Java AWT 2D
  - label: Enemy AI
    value: Chaser + BFS pathfinder
  - label: Map
    value: Tile grid + minimap
  - label: Mechanics
    value: Circuit gates + power-ups
badge: Java Arcade Game
featured: false
media:
  - type: image
    src: /images/projects/reconnect.webp
    width: 505
    height: 436
    alt: Reconnect gameplay with the player, enemies, and circuit gates on a tile map
    caption: Repairing circuits while enemies close in.
thumb:
  type: image
  src: /images/projects/reconnect.webp
  alt: Reconnect gameplay
stack:
  - Java
  - Java AWT / Swing
  - Tile-grid maps
  - BFS pathfinding
  - Sprite sheets
links:
  - label: GitHub
    href: 'https://github.com/malekhammoud/Reconnect'
caseStudyText:
  problem: >-
    Build a finished arcade game with no engine: a walkable map, items to
    collect, gates that block the path until you spend materials, and enemies
    that chase the player through the maze, all from first principles.
  constraint: >-
    Two mechanics made it hard. Enemies had to find their way through a maze,
    not fly straight at the player. And gates interrupt the flow: each one has
    to be paid for with collected material and then opened, and some are fake,
    so the player has to think instead of just hoarding.
  whatIBuilt: >-
    The map and the enemy map are parallel int grids in Map.java (wall, path,
    circuit, gate, fake gate, power-up), drawn as fixed walls plus a scrolling
    window. There are two enemy types: a chaser that steps toward the player
    every 30 frames, and a pathfinder that runs a breadth-first search over the
    tile grid for the shortest route every 35 frames, both built on one
    queue-based grid walk.


    Materials refill your inventory. Paying for a working gate and switching it
    on wins the level; a fake gate costs you. Four power-ups (speed, +10
    inventory, walk through walls, invincibility) drop on a timer. A static
    minimap and per-gate state read from the same map arrays.
  outcome: >-
    A complete, playable arcade game written from scratch in Java, with a
    data-driven level system, sound, high scores, and two enemy AI behaviours.
---
