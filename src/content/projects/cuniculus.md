---
title: Cuniculus
summary: Music visualizer for whatever your computer is playing, inspired by the rabbit-hole tunnel from Sonique.
tags: [Python, PyQt6, OpenGL, PipeWire, Linux]
order: 3
accent: '#3ee6ff'
repo: https://github.com/Obscuratea/cuniculus
image: /projects/cuniculus/rabbit-hole.jpg
imageAlt: Rabbit Hole visualizer, a twisting neon tunnel
gallery:
  - { src: /projects/cuniculus/lodestar.jpg, alt: "Lodestar visualizer, a liquid-metal star with spikes", caption: "Lodestar" }
  - { src: /projects/cuniculus/cymatica.jpg, alt: "Cymatica visualizer, glowing sand on a vibrating plate", caption: "Cymatica" }
  - { src: /projects/cuniculus/fiesta.jpg, alt: "Fiesta visualizer, fireworks over a city and a lake", caption: "Fiesta" }
  - { src: /projects/cuniculus/nova.jpg, alt: "Nova visualizer, a radial spectrum burst", caption: "Nova" }
  - { src: /projects/cuniculus/controls.jpg, alt: "The control strip", caption: "Controls" }
---

A music visualizer for whatever your computer is playing. It reacts to the kick, the pitch and the energy
of the track, so a breakdown looks calm and a drop goes all out. *Cuniculus* is Latin for rabbit.

## Visualizers

- **Rabbit Hole:** a neon tunnel that surges on every kick
- **Lodestar:** a liquid-metal star with spikes for bass, mids and highs
- **Cymatica:** glowing sand on a vibrating plate, shaped by pitch
- **Fiesta:** fireworks over a city
- **Nova:** a spectrum burst, and the example for writing your own

Each visualizer is a plugin with one shader file. MIT licensed.

## Run

Clone the repo and run `./run.sh` (`--demo` for the built-in demo track). Needs PipeWire, Python with PyQt6
and numpy, and OpenGL 4.1. Tested on CachyOS (KDE Plasma).
