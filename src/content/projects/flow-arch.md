---
slug: flow-arch
title: 'Flow Arch: A Focus-First Linux Distribution'
subtitle: >-
  An Arch Linux distribution that enforces focus at the compositor, where a
  blocker can't be closed with a hotkey.
summary: >-
  An Arch Linux distribution on the Hyprland Wayland compositor with enforced
  Pomodoro breaks, intention prompts before work, goal-based site blocking, and
  a custom Calamares installer. 1,300+ downloads and a SourceForge Rising Star
  Award.
category: Systems / OS
year: '2026'
status: PRODUCTION
metrics:
  - label: Downloads
    value: 1,300+
  - label: Idle Memory
    value: ~380 MB
  - label: Desktop
    value: Hyprland (Wayland)
  - label: Award
    value: SourceForge Rising Star
badge: 1,300+ Downloads · SourceForge Rising Star Award
featured: true
media:
  - type: video
    poster: /videos/flowarch.poster.jpg
    sources:
      - src: /videos/flowarch.webm
        type: video/webm
      - src: /videos/flowarch.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: >-
      A Flow Arch session on Hyprland with intention prompts and session
      management.
thumb:
  type: image
  src: /videos/flowarch.poster.jpg
  alt: Flow Arch desktop
stack:
  - Arch Linux / archiso
  - Hyprland (Wayland)
  - Python
  - QML / Qt
  - SDDM
  - Calamares
links:
  - label: Website
    href: 'https://flowarch-os.github.io/'
  - label: SourceForge
    href: 'https://sourceforge.net/projects/flow-arch/'
  - label: Technical Log
    href: /logs/flow-arch
caseStudyText:
  problem: >-
    Every focus tool I'd used ran inside the environment it was meant to
    protect you from. A browser extension or menu-bar blocker is one hotkey or
    pkill away from being disabled, because it runs at the same permission level
    as the distractions. Enforcement belongs in the compositor and session
    manager, which control the screen before any app does.
  constraint: >-
    Strangers install an OS on hardware I've never seen. It has to boot cleanly
    on Intel, AMD, and NVIDIA, survive Arch's rolling release, and build
    reproducibly in CI. The focus tooling also had to be config-driven (goals,
    blocklists, and themes in one settings JSON), not hard-coded.
  whatIBuilt: >-
    session_manager.py sits at the centre. It applies per-goal themes and hosts
    blocklists, closes distracting windows by matching their titles against a
    session keyword list (with a hyprctl socket for instant checks), samples the
    screen with grim for an HSV-based visual guard, and enforces Pomodoro breaks
    by re-locking hyprlock if you unlock early. An optional shutdown script asks
    for session feedback, logs it to ~/session_logs.jsonl, and powers the
    machine off at the deadline.


    Around it is a full archiso build with a Calamares shellprocess step that
    enables SDDM and NetworkManager and installs the theme. The whole session
    idles at about 380 MB.
  outcome: >-
    1,300+ downloads and a SourceForge Rising Star Award. Focus is enforced
    below the apps, where it can't be clicked away.
---
