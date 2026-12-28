---
# TODO(confirm): does the game have a name? Was it solo or a team build, and for which course?
slug: 1v1-platformer-game
title: '1v1 Platformer: Two-Player Java Game'
subtitle: A two-player platform fighter with gravity and collision physics, in plain Java.
summary: >-
  A from-scratch Java platformer: a 10 ms Swing Timer game loop, per-axis
  platform collision, gravity with momentum, and a stomp-your-opponent versus
  mode with an optional AI opponent. Built as a final project for a computer
  science course.
category: Games / Physics
year: '2024'
status: OPEN SOURCE
metrics:
  - label: Engine
    value: Java AWT / Swing
  - label: Modes
    value: 2-player versus + AI
  - label: Game Loop
    value: 10 ms Swing Timer
  - label: Physics
    value: Per-axis collision
badge: Java Versus Platformer
featured: false
media:
  - type: video
    poster: /videos/javagame.poster.jpg
    sources:
      - src: /videos/javagame.webm
        type: video/webm
      - src: /videos/javagame.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: A two-player match with platform collisions and stomps.
thumb:
  type: image
  src: /videos/javagame.poster.jpg
  alt: 1v1 platformer match
stack:
  - Java
  - Java AWT / Swing
  - HSA2 GraphicsConsole
  - Sprite animation
links:
  - label: GitHub
    href: 'https://github.com/malekhammoud/JavaProject'
caseStudyText:
  problem: >-
    Two players fight on one keyboard at the same time, with animated sprites
    and platform collisions, in plain Java with no game engine. An AI opponent
    can take the second player's place.
  constraint: >-
    Swing's key listeners fire on discrete events and can't reliably track two
    players holding keys at the same time. That rules out the listener approach
    and forces a frame-driven loop that polls held keys directly.
  whatIBuilt: >-
    A Swing Timer firing every 10 ms runs the game. Each tick polls the held
    keys for both players, applies gravity and per-axis platform collision (the
    top of a platform stops a fall, the bottom stops a jump, the sides stop a
    slide), and advances 12-frame running sprites (Minotaur and Reaper) so the
    animation follows each player's state.


    Player 2 becomes a simple tracking AI when toggled. Landing on the
    opponent's head costs them a life (3 hearts each) and resets both players.
    Random platform rows and an easy, medium, or hard level setting change
    every match.
  outcome: >-
    A responsive arcade platformer with two simultaneous players, animated
    sprites, sound, and an optional AI opponent, with no game engine.
---
