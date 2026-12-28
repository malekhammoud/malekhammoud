---
# TODO(confirm): 8 servos or 10? If 8, delete "two of them reserved for a pickup gripper".
# TODO(confirm): what do the steppers physically move, and how many are there? This log says two; the project page says four. The paper describes a DC-motor suspension and a stepper-and-pulley collection system.
slug: walking-robot
title: 'Recording Gaits Instead of Coding Them: A ROS2 Walking Robot'
date: '2025-03-12'
readTime: 4 min read
category: Hardware / Robotics
description: >-
  A four-legged walking robot on ROS2 and a Raspberry Pi: one command topic
  between hardware and GUI, a Tkinter interface that draws the robot from
  forward kinematics, and a record-and-playback loop that turns gaits into
  data instead of code.
tags:
  - Robotics
  - ROS2
  - Python
  - Hardware
  - Kinematics
featured: false
relatedProject: walking-robot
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
  - type: image
    src: /images/logs/gui.png
    width: 987
    height: 711
    alt: Joint-control GUI with a stick-figure model of four legs, upper and lower sliders for each leg, and Grip, Start Walking, Start Recording, and Play Recording buttons
    caption: >-
      The joint-control GUI: per-joint sliders, draggable joints, and a live
      model of the robot.
  - type: video
    sources:
      - src: /videos/articles/sway.webm
        type: video/webm
      - src: /videos/articles/sway.mp4
        type: video/mp4
    poster: /videos/articles/sway.poster.jpg
    ratio: 'aspect-[4/3]'
    caption: >-
      The recorded gait replaying while the body posture is adjusted.
thumb:
  type: image
  src: /images/logs/gui.png
  alt: Walking robot joint-control GUI
---
## The problem with hard-coded gaits

A walking robot's gait sits somewhere between engineering and choreography. A lot of leg projects hard-code arrays of servo angles in firmware, so every mechanical change (a longer leg, a stripped gear, a new bracket) turns a tweak into a recompile. I wanted the opposite: a gait you record and tweak with your mouse.

The robot is built from two kinds of actuators:

- **Stepper motors**: two 4-wire steppers, with step sequences driven straight off GPIO.
- **Eight servos**: two per leg (upper and lower) across four legs.

The software is split too, along a transport boundary, so each half can be built on its own.

## ROS2: one topic, two packages

The key design choice is the boundary between two ROS2 Humble packages:

- **robot_controller** owns the hardware. It subscribes to a single `robot_command` topic and reads a tiny text protocol:
  - `'L'` / `'R'` → rotate a stepper 512 steps
  - `'S1:90'` → move one servo to an angle
  - `"A 90;B 45;C 120;…"` → move several servos at once (what the GUI sends most)
- **robot_interface** is the human side: a Tkinter app that publishes to that same topic and draws the robot as it responds.

Because the two packages share only a topic, not memory, they don't have to run on the same machine: the GUI can sit on a laptop while `controller_node` runs on the Pi. The controller also has a simulation mode: if `RPi.GPIO` isn't present, it logs and keeps parsing commands. That let me develop the protocol against the running GUI before a single wire was connected.

## Drawing the robot: forward kinematics

The GUI doesn't draw a cartoon. It solves the joint positions of all four legs in screen space:

```python
def calculate_joint_pos(self, base_x, base_y, angle, length=80):
    rad = math.radians(angle)
    x = base_x + length * math.cos(rad)
    y = base_y + length * math.sin(rad)
    return x, y
```

Each hip is fixed. The knee is `hip + leg_upper` at the upper-leg angle, and the foot is `knee + leg_lower` at `upper + lower - 90`. The lower leg hangs off the end of the upper leg, not off the hip; getting that wrong is a common bug in leg animations. A debug overlay draws reference lines and live angle labels, so the numbers on screen are the angles the controller will command.

Two ways to pose it:

- **Sliders** per joint (0–180°), which update the model and publish as you drag.
- **Drag**: grab any joint (10 px pick radius) and move it; the leg recomputes and republishes as you go.

## Gaits as data: record and playback

The GUI has a record button. It captures joint frames into `recorded_frames` while you pose the robot by hand (lift a leg, swing it forward, set it down), then replays them in a loop as a walking cycle, stepping each joint through the angles between frames over a set time. This is the decision that made the project feel small:

- Record the pose sequence live.
- Play it back and watch the robot repeat it.
- After a mechanical change, or one sloppy joint, record again instead of editing code.

There's also a Grip macro and Start/Stop Walking buttons, with two of the servos reserved for a pickup gripper. The robot was designed as the recovery half of my litter system: the piece that walks to an object the drone found.

## What had to be engineered

The GPIO bookkeeping was the unglamorous part: four stepper pins with an 8-step coil sequence, eight servos at 50 Hz on dedicated pins, and a multi-servo command that has to be parsed without stalling the ROS chain. Writing it as a proper driver node instead of one-off scripts meant the same protocol node served the record/playback GUI and was ready for an autonomous controller.

## Result

The recorded gait walked at about **3 cm/s**. Slow, but stable: it never tipped over in testing. That's far too slow for cleanup work, and the robot stayed a prototype that was never integrated with the drone. The next step I'd take is a reinforcement-learned gait.

The takeaway: a walking robot is a gesture library. Build the recording loop before the perfect gait, and you can iterate on the gait for free.
