---
# TODO(confirm): keep this general essay published, or cut everything above "What building my own system taught me" and retitle it "What a Drone and a Walking Robot Taught Me"? It reads more like a school essay than the rest of the notes.
slug: robotics
title: 'The Field of Robotics: Impacts, Ethics, and Careers'
date: '2025-03-02'
readTime: 3 min read
category: Hardware / Robotics
description: >-
  What robotics changes for jobs, safety, and the economy, the ethical
  questions it hasn't answered, the careers behind it, and what building my
  own drone and walking robot taught me.
tags:
  - Robotics
  - Ethics
  - Research
  - AI
  - Economics
relatedProject: litter-detection
featured: false
media:
  - type: image
    src: /images/logs/robotics/1789266537686-robot.png
    width: 348
    height: 183
    alt: The four-legged walking robot standing on grass
    caption: My walking robot learning to walk.
thumb:
  type: image
  src: /images/logs/robotics/1789266537686-robot.png
  alt: The four-legged walking robot standing on grass
---
## Introduction

Robotics connects software to physics: computer vision, control theory, machine learning, and embedded hardware put together into machines that act on the world. It's also one of the few fields where a high-school project (a drone, a walking robot, a vision model) uses the same architecture as industrial systems.

## Societal impacts

### 1. Job displacement, and the jobs it creates

Robots automate repetitive physical work, which displaces manual jobs in warehouses, agriculture, and manufacturing. But every robot still needs people who design it, wire it, train its models, and show up when it breaks. Demand shifts toward systems integrators, embedded programmers, and maintenance technicians.

### 2. Safety: taking people out of harm's way

Autonomous systems earn their keep where people shouldn't be: deep-sea pipeline inspection, toxic waste cleanup, chemical handling in agriculture, and disaster search and rescue. Every hour an inspection robot spends in a dangerous site is an hour a person doesn't.

### 3. Education

Robotics is one of the most direct forms of STEM education. Linear algebra and PID control stop being abstract the moment a badly tuned loop drives a robot into a wall, and one build touches physics, calculus, and software at once.

## Economic impacts

- **Productivity and precision**: automated inspection and manufacturing run around the clock at tolerances no human hand holds.
- **Cost**: robotics lowers per-unit cost, but only for whoever can afford the first robot. That tension doesn't go away.
- **Competitiveness**: countries that invest in robotics and automated supply chains keep an industrial edge.

## Ethical questions

1. **Bias in autonomous decisions**: models trained on historical data carry its biases into physical actions, where the damage isn't a misfiled record but a misplaced spray or a wrong intervention.
2. **Autonomous weapons**: lethal autonomous systems need international regulation and a human in the loop. This is not a distant problem.
3. **Surveillance**: cheaper, quieter aerial platforms make constant surveillance the default unless privacy law keeps up.
4. **Accountability**: when an autonomous system fails, who is liable: the software engineer, the sensor vendor, or the operator? The field has barely started answering this.

## Career paths in robotics

| Specialization | Core focus | Typical stack |
| :--- | :--- | :--- |
| **Robotics Systems Engineer** | Mechanical design, control systems, sensor fusion | C++, ROS 2, CAD, MATLAB |
| **Autonomy / Vision Engineer** | Deep learning, SLAM, edge inference | PyTorch, OpenCV, CUDA, TensorRT |
| **Mechatronics / Embedded Engineer** | Firmware, PCB design, actuator drivers | C, Rust, FreeRTOS, KiCad, CAN bus |
| **Controls Engineer** | Kinematics, balance, state estimation | Kalman filters, PID, C++ |

## What building my own system taught me

Most of the above is theory until you build. My **Autonomous Litter Detection and Recovery System** paired an F450 drone (Pixhawk and Raspberry Pi over UART) with a walking robot. What I measured:

- **Vision on a drone works, but not at every height.** A YOLOv5 model reached **90% detection accuracy** on drone footage, even shot without a gimbal. The limit was altitude: one model can't cover every height, so the paper's next step is a separate model per altitude band.
- **Cheap GPS is good enough for tagging.** Loiter and landing held to about **1 metre** on average.
- **The spec sheet isn't the payload.** The F450 carried **500 g** on a short line with minimal oscillation. I stopped there to protect the motors, not because it hit a limit.
- **Walking is hard.** The walking robot moved at only **3 cm/s**. It never tipped over, but that's far too slow for cleanup. A reinforcement-learned gait is the obvious next step.

The full research paper is embedded below.

<iframe src="/Autonomous_Litter_Detection_and_Recovery_System.pdf#zoom=80&toolbar=1&navpanes=0" title="Autonomous Litter Detection and Recovery System research paper (PDF)" width="100%" height="700px" style="border: 1px solid var(--rule); border-radius: 4px; margin: 24px 0;">
    This browser does not support inline PDFs. <a href="/Autonomous_Litter_Detection_and_Recovery_System.pdf">Download the paper (PDF)</a>.
</iframe>
