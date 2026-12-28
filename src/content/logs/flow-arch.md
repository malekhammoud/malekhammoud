---
# TODO(confirm): break behaviour (during a break, is only the system-wide ad and tracker block on?).
# TODO(confirm): the window-title poll runs every 2 s (diagram) or every 5 s (section 3)? Is 5 s the cooldown instead?
# TODO(confirm): how the HSV "visual guard" works; it is in the architecture but never explained.
# TODO(confirm): is 380 MB idle the whole desktop or just the focus daemons?
slug: flow-arch
title: 'Flow Arch: Engineering a Productivity-First Operating System'
date: '2026-01-10'
readTime: 4 min read
category: Systems / OS
description: >-
  How Flow Arch enforces focus from the compositor down: Hyprland closes
  distracting tabs by window title, hyprlock breaks re-lock until they're
  over, per-goal hosts blocklists filter the network, and a deadline can shut
  the machine off. 1,300+ downloads and a SourceForge Rising Star Award.
tags:
  - Arch Linux
  - Hyprland
  - Wayland
  - Python
  - QML
  - Systems
featured: true
relatedProject: flow-arch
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
      A Flow Arch session: the Hyprland desktop with the focus overlays
      running.
  - type: image
    src: /images/projects/flowarch.gif
    width: 800
    height: 450
    alt: Animated Flow Arch desktop running a focus session
    caption: A focus session in progress. The system idles at about 380 MB of RAM.
thumb:
  type: image
  src: /videos/flowarch.poster.jpg
  alt: The Flow Arch desktop
---
## Why another Linux distribution?

Desktop operating systems are built to keep you engaged: notifications, badges, background hooks. And every focus tool that lives inside an app (site blockers, Pomodoro timers, menu-bar widgets) can be dismissed with the same privilege it uses to nag you: a hotkey, an incognito window, or `pkill`. Enforcement has to sit one layer down, in the compositor and session manager, below the apps.

Flow Arch is that layer, built on **Hyprland**. The idea is simple and harsh: focus rules live where the window manager already controls the desktop, so getting around them means fighting the compositor, not an app.

## The architecture

```text
               Hyprland (Wayland compositor)
        ┌────────────────────────────────────────┐
        │  session_manager.py                    │
        │   - Pomodoro state machine             │
        │   - hyprlock break lockouts            │
        │   - window-title keyword blocking      │
        │   - screenshot "visual guard" (HSV)    │
        │   - hosts blocklist + goal filter      │
        │   - ~/session_logs.jsonl audit trail   │
        └───────────────────┬────────────────────┘
                            │ hyprctl socket / files
        ┌───────────────────▼────────────────────┐
        │  shutdown_script.py (deadline → off)   │
        │  hosts_manager.py   (system ad-block)  │
        └────────────────────────────────────────┘
```

## 1. Intentions before the desktop

A session starts before the desktop does. At login, SDDM writes your goal, intention, and duration to `/tmp/sddm_session.json`, and `session_manager.py` reads it. A duration of 0 is "normal mode": it applies your goal's theme and exits.

Everything worth blocking is config, not code. The manager loads `~/.config/hypr/settings.json`, whose `focus.goals`, `filters.goal_filters`, `keyword_blacklist`, and `goal_themes` entries decide what a session does. Add a goal, attach a blocklist and a theme, and the whole focus suite knows about it.

## 2. A Pomodoro that locks the screen

The Pomodoro loop is the core. During the work phase a background loop watches your windows; when the timer ends it enters a **lock loop** that keeps launching `hyprlock` with a dedicated break config:

```text
[Work phase → every 2 s: write timer, check window titles, maybe visual guard]
        │
        ▼  (break due)
[hyprlock launched with HYPRLOCK_UNIFIED.conf]
    │  user unlocks early?
    ▼     └── "Break Not Over" → re-lock. Repeat.
[After break: CheckIn overlay asks for the next intention]
```

Unlock during a break and the loop sleeps 0.5 s, sees time is still left, and re-launches the lock with "Break Not Over, Screen re-locking…". The only way out is to wait out the break. That's the point.

## 3. Blocking by window title, at the compositor

The manager doesn't stop at `/etc/hosts`. A **window-title guard** lists Hyprland's clients every 5 s (`hyprctl clients -j`), strips spaces from each title, and if it matches a keyword in the session's `keyword_blacklist` (also space-stripped), sends a compositor shortcut that closes just that tab:

```python
subprocess.run(["hyprctl", "dispatch", "sendshortcut",
                f"CTRL,W,address:{address}"])
notify("Focus Guard", f"Closed Tab: {title} (Keyword: {kw})", "critical")
```

On top of that, the active window's title is checked on every `windowtitle` event from Hyprland's socket, so switching to a banned tab is caught when the title changes, not on the next poll. A 5 s cooldown stops the same window from being hit twice, and the guard closes the tab (`CTRL+W`), never the whole window.

## 4. System-wide ad-blocking and per-goal filters

Filtering happens at the system boundary, not in the browser. `hosts_manager.py` writes `/etc/hosts` to block ad and tracker domains system-wide, and each session adds its goal's blocklist on top. For harder cases, a media-blackout mode also blocks known video CDNs (`googlevideo.com`, `ytimg.com`, `tiktokv.com`, and more). During a "code" session you get the code blocklist; during a break, only the system-wide ad and tracker block stays on.

## 5. Deadlines that are deadlines

`run_standard_timer` counts down, warns at 60 s, then hands off to `shutdown_script.py`. That script shows a SessionFeedback prompt (QML/GTK) where you rate the session and leave a comment, logs it to `session_logs.jsonl` as a `"type":"feedback"` entry with your goal and intention, and then runs `systemctl poweroff`. No snooze. You asked for a hard stop, and the machine gives you one, plus a record of how the session went.

## 6. Everything logged

Every session writes to `~/session_logs.jsonl` (login, Pomodoro segments, feedback), so Flow Arch can tell you later what you did with your time, the one productivity metric the desktop never gives you.

## Shipping it

The whole tree ships as an **archiso** build with a custom Calamares `shellprocess.conf`: on first boot it sets up `sddm`, NetworkManager, Bluetooth, and power profiles, and copies the SDDM theme into place.

1,300+ downloads and a SourceForge Rising Star Award later, the same guards that catch me slacking are catching other people, on a system that idles at about 380 MB of RAM.

The rule behind all of it: enforcement lives below the thing being enforced.
