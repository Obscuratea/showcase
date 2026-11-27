---
title: Vox
summary: Free audio mixer and router for Linux gamers and streamers, built on PipeWire. Now an AppImage.
tags: [Rust, QML, PipeWire, Linux, AppImage]
order: 1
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

An audio mixer and router for Linux, for gaming, streaming and calls: split game, chat and music, send
them to your headphones and to virtual mics for Discord and OBS, and clean up your voice on the way.
The audio engine is Rust on PipeWire, and the interface is Qt Quick. Free, with no paid version.
Previously named Vox Obscurus. Not affiliated with VB-Audio.

Made by Obscuratea, who designs Vox, decides what it does and how it looks, tests every release and
publishes it. The code is written with Claude Code (an AI coding tool), and
[how it is tested](https://github.com/Obscuratea/vox-obscurus/blob/main/TESTING.md) is public.

## Install

**Any distribution: the AppImage.** One file that runs on its own. Download
`vox-obscurus-*-x86_64.AppImage` from the
[releases](https://github.com/Obscuratea/vox-obscurus/releases/latest), make it runnable and start it.
Its built-in updater replaces the file with each new version.

**Arch, CachyOS, EndeavourOS, Manjaro:** the `.pkg.tar.zst` package from the same page, installed with
`sudo pacman -U`.

Vox needs a system that uses PipeWire for its sound (0.3.77 or newer) on a 64-bit x86 PC. Most current
distributions do; systems still on PulseAudio, such as Ubuntu 22.04, are not supported.

## Tested on 7 distributions

The AppImage is started in a fresh container of each distribution, with that distribution's
own PipeWire, and checked that all of Vox's devices appear:

| Distribution | PipeWire | Result |
| --- | --- | --- |
| Ubuntu 24.04 LTS (also Linux Mint 22) | 1.0.5 | works |
| Ubuntu 25.10 | 1.4.7 | works |
| Debian 13 | 1.4.2 | works |
| Fedora 42 | 1.4.11 | works |
| Fedora 43 (also Bazzite) | 1.4.11 | works |
| Arch Linux | 1.6.12 | works |
| openSUSE Tumbleweed | 1.6.11 | works |
| Debian 12 | 0.3.65 | too old |

Anyone can rerun it with `Scripts/test_appimage.sh`. Unit and interface tests run on every change, and
CPU and memory are checked by hand before each release.

## Features

- Hardware inputs (up to 5) and virtual inputs (up to 6): devices named *Vox Apps*, *Vox Media* and so on
  that programs play into.
- A outputs (up to 5) for headphones and speakers, and B outputs (up to 3): virtual mics such as
  *Vox B1 (Mic)* for Discord, OBS and other programs.
- Routing per input to any output, or from the Routing page.
- Noise gate, bass, brightness, pitch and auto-duck on hardware inputs.
- Six-band parametric EQ on every channel, a compressor on every input and a limiter on every output.
- Mono and Dim on outputs, and recording any output to FLAC, WAV or Opus.
- Solo, per-program mute, and dragging a program onto a virtual input.
- Scenes, custom channel names, a tray icon, start with the computer and mute mics on screen lock.
- Global shortcuts on KDE Plasma: push to talk, mute mics, next scene, show or hide.
- Themes: Night, Glass, Light, Gold, or a picture as the background.
