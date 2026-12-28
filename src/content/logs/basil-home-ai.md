---
# TODO(confirm): source for "over half of all food produced in Canada is wasted" and "$1,300 a year per household".
slug: basil-home-ai
title: 'Basil Home AI: An Embedded Smart Fridge on QNX'
date: '2025-07-28'
readTime: 3 min read
category: Hardware / AI
description: >-
  How four of us turned QNX on a Raspberry Pi, a custom YOLOv5 model, a
  FastAPI inventory backend, and Gemini into a working smart-fridge retrofit
  in 36 hours at Hack the 6ix, and won Deloitte's Best Use of AI for Green.
tags:
  - QNX RTOS
  - Raspberry Pi
  - YOLOv5
  - Gemini API
  - FastAPI
  - Hackathon Winner
featured: true
relatedProject: basil-home-ai
media:
  - type: image
    src: /images/photos/ht6ix.webp
    width: 800
    height: 1065
    alt: The four-person team at Hack the 6ix, one member holding up the Raspberry Pi build
    caption: The team at Hack the 6ix 2025, where we won Deloitte's Best Use of AI for Green.
  - type: video
    sources:
      - src: /videos/basil.webm
        type: video/webm
      - src: /videos/basil.mp4
        type: video/mp4
    ratio: 'aspect-[16/9]'
    caption: Live grocery detection feeding the inventory.
thumb:
  type: image
  src: /videos/basil.poster.jpg
  alt: Basil Home AI detecting groceries
---
## The problem: waste is a visibility problem

In Canada, over half of all food produced is wasted, and the average household throws away more than $1,300 a year. Most household waste comes from two blind spots: buying what you already own (buried at the back of the fridge), and letting what you own expire before you think to cook it.

The usual smart-fridge answer is a $2,500+ appliance. At Hack the 6ix 2025, our four-person team set out to build a retrofit instead, called FridgeMind at the time: add vision and AI to the fridge you already have, in 36 hours.

## Four pieces, one data flow

We split the build like a product, one piece per person:

- **QNX RTOS on a Raspberry Pi**: the camera node inside the fridge. This was my piece.
- **Custom YOLOv5**: grocery detection from the live stream.
- **FastAPI backend**: inventory state, expiry logic, recipe routing.
- **Expo app**: the interface, with AssemblyAI voice for hands-free use.

No single piece was the hard part. The hard part was getting all four to agree on one data flow by morning: camera frames → detection counts → inventory with expiry dates → a recipe prompt → the app.

## Why QNX on the hardware side

When the door closes you want an image captured and served right away. Desktop Linux doesn't promise that well: it boots slowly and its scheduling isn't deterministic. **BlackBerry QNX RTOS** is built for this: microkernel isolation, deterministic scheduling, and a small footprint.

For me the milestone was shipping a working QNX system at all inside a hackathon: standing up the network, getting dependencies onto it, and getting the camera stream out of an OS most engineers only meet in safety-critical work.

## The computer vision pipeline

```python
import torch
import requests

model = torch.hub.load('ultralytics/yolov5', 'custom', path='weights/exp14-last.pt')
model.conf = 0.8  # only confident detections touch inventory

results = model(frame)  # frame from the fridge camera stream
detections = results.pred[0]
object_count = {}
for x1, y1, x2, y2, conf, cls in detections:
    label = model.names[int(cls)]
    ...
# POST per-class counts to the backend
requests.post('http://localhost:5000/food-detect', json=object_count)
```

The model was trained on 300+ hand-picked food images, and the loop keeps a high confidence floor so a blurry frame can't invent groceries. The backend gets per-frame class counts, not a raw stream of boxes, because counts are what a backend written in a weekend can store and reason over.

## Expiry before recipes

Most food-waste demos just list what's in the fridge. Ours ranked the inventory by urgency before the LLM saw it:

```text
🚨 USE TODAY/TOMORROW   (≤ 2 days)
⚠️  USE WITHIN THE WEEK  (3–7 days)
✅  GOOD FOR LATER       (8+ days)
```

Gemini was then prompted to turn the soonest-expiring bucket into recipes: not "what's in the fridge" but "use this before it goes bad." That step is what turns recognition into less waste, and it's why the demo read as a product and not a gimmick.

## The demo

The Deloitte judges saw a live flow: the camera in the fridge, the inventory updating on screen, and recipes generated on the spot, with the camera feed visible the whole time. The lesson for any hardware hackathon: make the data path visible. If judges can watch a detection land in your app seconds after the door closes, the pitch makes itself.

## From FridgeMind to Basil

The inventory-and-recipe core outlived the weekend. FridgeMind became Basil, a kitchen assistant with a production FastAPI backend and an Android app built on the same camera-to-expiry-to-recipe flow.
