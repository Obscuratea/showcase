---
title: Vox Pro
summary: The bigger Vox, with more channels and a plugin rack for LV2, CLAP and VST3. Now an AppImage.
tags: [Rust, QML, PipeWire, Linux, AppImage]
order: 2
accent: '#ff86bd'
repo: https://github.com/Obscuratea/vox-pro
link: https://github.com/Obscuratea/vox-pro/releases/latest
linkLabel: Download
image: /projects/vox-pro/main.png
imageAlt: Vox Pro mixer with all of its channels on a wide screen
gallery:
  - { src: /projects/vox-pro/rack.png, alt: "Plugin rack on a channel", caption: "Plugin rack" }
  - { src: /projects/vox-pro/inspector.png, alt: "Inspector on the mic with voice tools", caption: "Voice tools" }
  - { src: /projects/vox-pro/eq.png, alt: "Parametric EQ editor", caption: "Parametric EQ" }
  - { src: /projects/vox-pro/routing.png, alt: "Routing page", caption: "Routing" }
---

Everything in Vox, plus more channels and a plugin rack. Free.

Made by Obscuratea. The code is written with Claude Code;
[how it's tested](https://github.com/Obscuratea/vox-pro/blob/master/TESTING.md).

## Install

- **Any distribution:** download the AppImage from the
  [latest release](https://github.com/Obscuratea/vox-pro/releases/latest), make it runnable and start it.
- **Arch-based:** the `.pkg.tar.zst` from the same page, with `sudo pacman -U`.

Needs PipeWire 0.3.77+ on a 64-bit x86 PC. Tested on the same 7 distributions as Vox.

## Features

- Up to 6 hardware inputs, 8 virtual inputs, 6 outputs and 4 virtual mics
- Plugin rack: LV2, CLAP and VST3, up to six per channel
- Everything else in Vox: voice tools, parametric EQ, compressor, limiter, recording, scenes, themes
