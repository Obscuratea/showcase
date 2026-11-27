---
title: Cuniculus
summary: Music visualizer for whatever your computer is playing, inspired by the rabbit-hole tunnel from Sonique.
tags: [Python, PyQt6, OpenGL, PipeWire, Linux]
order: 3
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

A music visualizer that listens to whatever your system is playing, through PipeWire: no player and no
setup. *Cuniculus* is Latin for rabbit and for burrow. Its visualizers react to the kick, the pitch and how
big the moment is, not just to loudness, so a breakdown looks calm and a drop goes all out. Screenshots
are from the built-in demo track, at its drop.

## Visualizers

- **Rabbit Hole**: a twisting neon tunnel. The walls are the spectrum, every kick fires a ring of light
  ahead of you and surges the speed, and the tunnel changes shape every 16 kicks.
- **Lodestar**: a liquid-metal star with spikes for bass, mids and highs, so a kick visibly punches the big
  spikes out.
- **Cymatica**: glowing sand on a vibrating plate. Low sounds make a few big shapes, higher sounds finer
  lattices, and the pattern morphs as the pitch slides.
- **Fiesta**: fireworks over a city and a lake. Kicks launch shells, the skyline is the spectrum and the
  highs rain confetti.
- **Nova**: a radial spectrum burst that turns with the tempo. Also the small example to copy.

Visualizers are plugins, each a folder with one shader file, so anyone can write their own. MIT licensed.

## Run

Clone the repository and start `./run.sh`; `./run.sh --demo` plays the silent demo track, and
`./install.sh` adds it to the app launcher. It needs PipeWire, Python with PyQt6 and numpy, and a GPU with
OpenGL 4.1. Tested on CachyOS with KDE Plasma on Wayland; it has no desktop-specific code.
