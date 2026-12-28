---
slug: self-hosting-llm-mac-mini
title: 'Running Open-Weight LLMs on a Mac Mini: What Mattered'
date: '2026-01-20'
readTime: 3 min read
category: Local AI / Systems
description: >-
  Why I moved my models onto a desk, why memory bandwidth decides tokens per
  second, and the unglamorous work (context caps, launchd supervision, one
  model in memory at a time) that keeps a local model server alive.
tags:
  - Mac Mini
  - Apple Silicon
  - MLX
  - Local AI
  - FastAPI
  - Quantization
featured: false
---
## Why I moved my models onto a desk

Two things pushed me off hosted APIs. Every prompt I sent to a vendor was private code, documents, and logs leaving a network I control. And the bill grew every time an integration got more use: usage pricing taxes the thing you're trying to grow.

Open-weight models on local hardware fixed both, then handed me a different problem: keeping a model server alive on a machine that sits in a room. This is what it took.

## The hardware question is a memory-bandwidth question

People frame local inference as a compute problem. For generating tokens, it isn't. Each new token means reading the entire set of weights out of memory, doing the matmuls, then doing it all again for the next token. The bottleneck is how fast weights stream to the compute, not how many cores sit idle. That one fact drives nearly every decision below.

An M4 Mac Mini with 32 GB of unified memory puts the whole model behind one high-bandwidth pool and draws little power. For 7B–14B models, it's the right machine. For anything much larger, it isn't: the weights stop fitting, and the moment the machine pages to SSD, throughput collapses.

## Quantization is where the budget gets decided

| Format | 14B model footprint | Effect on a 32 GB box |
| :--- | :--- | :--- |
| FP16 | ~28 GB | Overshoots once the OS and apps want memory; starts paging |
| INT8 | ~15 GB | Fits with room to spare; modest bandwidth cost |
| INT4 | ~8.5 GB | Fastest streaming; small quality hit, fine for code and docs |

I default to 4-bit. A 14B model lands around 8.5 GB, leaving room for the OS and everything else. I keep 8-bit around for answers that have to be exact: 4-bit occasionally gets precise answers wrong, and stepping up a level without new hardware is worth the disk space.

The rule I settled on: run the largest model that fits at 4-bit without getting near the ceiling. Speed comes from bandwidth. Quality comes from size. The ceiling doesn't negotiate.

## The hard part is keeping it running

Inference was the easy 10%. The other 90% was keeping the process alive. Three things bit me:

**Swap is the enemy.** Once a 32 GB machine starts paging, time to first token goes from milliseconds to seconds of disk reads. I put a hard cap on prompt length (~8k tokens) and truncate rather than allocate. That single guard prevented more problems than any amount of tuning.

**Two models resident is two models too many.** Hot-swapping looks free until you notice that loading a second model while the first is still in memory doubles the footprint at the worst possible moment. I invalidate the previous Metal buffers before loading new weights, so only one model is ever live.

**Crashes are normal, not outages.** A bad context or memory spike takes the worker down. Babysitting a terminal isn't infrastructure, so the router runs as a launchd service with `KeepAlive`: launchd restarts it within seconds, using the init system macOS already runs. Treat a crash as a recoverable event and most of the operational stress disappears.

The router itself is small: FastAPI streaming over Server-Sent Events so the first token arrives before the answer finishes, an API key, and the context cap.

## What I'd tell someone starting this

- **Bandwidth decides tokens per second; cores don't.** Size the model to memory, not to CPU.
- **The boring 90% is the product.** Loading weights and answering one prompt is a demo. Supervision, bounds, and auth are what make it a service.
- **Never let it swap.** A context cap is cheaper than every other fix combined.
- **Keep 8-bit within reach.** Quantization is a dial, not a religion.
- **A desk box beats a rental for steady, private load.** No per-token invoice, no data leaving the network, and it comes back by itself after it dies at 3 a.m.

The trade is some quality and the occasional debugging session instead of a monthly bill. For internal work, I'd make it again.