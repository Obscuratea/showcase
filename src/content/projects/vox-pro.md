---
title: Vox Pro
summary: The bigger Vox, with more channels and a plugin rack for LV2, CLAP and VST3. Now an AppImage.
tags: [Rust, QML, PipeWire, Linux, AppImage]
order: 2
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

The larger sibling of Vox, for streaming and podcasting: everything in Vox, with more channels and a
plugin rack. The audio engine is Rust on PipeWire, and the interface is Qt Quick. Free, like Vox.

Made by Obscuratea, who designs it, tests every release and publishes it. The code is written with
Claude Code (an AI coding tool), and
[how it is tested](https://github.com/Obscuratea/vox-pro/blob/master/TESTING.md) is public.

## Install

**Any distribution: the AppImage.** Download `vox-pro-*-x86_64.AppImage` from the
[releases](https://github.com/Obscuratea/vox-pro/releases/latest), make it runnable and start it. It
updates itself.

**Arch-based systems:** the `.pkg.tar.zst` package from the same page, installed with `sudo pacman -U`.

Like Vox it needs PipeWire (0.3.77 or newer) on a 64-bit x86 PC, and it is tested the same way on
Ubuntu, Debian, Fedora, Arch and openSUSE.

## Features

Everything in Vox, plus:

- Up to 6 hardware inputs, 8 virtual inputs, 6 outputs and 4 virtual mics.
- A plugin rack on every channel: LV2, CLAP and VST3, up to six per channel, with a switch to bypass the
  chain. Install plugins from your package manager or drop one onto the rack.

Shared with Vox:

- Noise gate, bass, brightness, pitch and auto-duck on hardware inputs.
- Parametric EQ on every channel, a compressor on every input and a limiter on every output.
- Recording any output to FLAC, WAV or Opus.
- Routing page, solo, per-program mute, drag-to-route, scenes and custom channel names.
- Tray icon, global shortcuts on KDE Plasma, start with the computer, mute mics on screen lock.
- Themes: Gold, Night, Glass, Light, or a picture as the background.
