---
title: Vox
summary: Free audio mixer and router for Linux gamers and streamers, built on PipeWire. Now an AppImage.
tags: [Rust, QML, PipeWire, Linux, AppImage]
order: 1
accent: '#ffb547'
repo: https://github.com/Obscuratea/vox-obscurus
link: https://github.com/Obscuratea/vox-obscurus/releases/latest
linkLabel: Download
image: /projects/vox/mixer.png
imageAlt: Vox mixer with hardware inputs, virtual inputs, outputs and virtual mics in the Night theme
gallery:
  - { src: /projects/vox/inspector.png, alt: "Inspector on the mic with noise gate, tone and auto-duck", caption: "Voice tools on the mic" }
  - { src: /projects/vox/output.png, alt: "Inspector on a virtual mic with EQ, limiter and recording", caption: "Virtual mic, limiter and recording" }
  - { src: /projects/vox/eq.png, alt: "Six-band parametric EQ editor", caption: "Parametric EQ" }
  - { src: /projects/vox/routing.png, alt: "Routing page connecting inputs to outputs", caption: "Routing" }
  - { src: /projects/vox/gold.png, alt: "Mixer in the Gold theme", caption: "Gold theme" }
  - { src: /projects/vox/light.png, alt: "Mixer in the Light theme", caption: "Light theme" }
---

An audio mixer for gaming, streaming and calls. Split game, chat and music, send them to your headphones
and to virtual mics for Discord and OBS. Free. Rust on PipeWire, Qt Quick interface. Previously named
Vox Obscurus.

Made by Obscuratea. The code is written with Claude Code;
[how it's tested](https://github.com/Obscuratea/vox-obscurus/blob/main/TESTING.md).

## Install

- **Any distribution:** download the AppImage from the
  [latest release](https://github.com/Obscuratea/vox-obscurus/releases/latest), make it runnable and start it.
- **Arch-based:** the `.pkg.tar.zst` from the same page, with `sudo pacman -U`.

Needs PipeWire 0.3.77+ on a 64-bit x86 PC.

## Tested on

| Distribution | PipeWire | Result |
| --- | --- | --- |
| Ubuntu 24.04 (also Mint 22) | 1.0.5 | works |
| Ubuntu 25.10 | 1.4.7 | works |
| Debian 13 | 1.4.2 | works |
| Fedora 42 | 1.4.11 | works |
| Fedora 43 (also Bazzite) | 1.4.11 | works |
| Arch Linux | 1.6.12 | works |
| openSUSE Tumbleweed | 1.6.11 | works |
| Debian 12 | 0.3.65 | too old |

## Features

- Up to 5 hardware inputs, 6 virtual inputs, 5 outputs and 3 virtual mics
- Noise gate, bass, brightness, pitch and auto-duck on mics
- Parametric EQ on every channel, compressor on inputs, limiter on outputs
- Record any output to FLAC, WAV or Opus
- Scenes, solo, per-program mute, drag-to-route
- Tray icon and global shortcuts (KDE Plasma)
- Themes: Night, Glass, Light, Gold, or a picture
