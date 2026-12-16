---
appId: turing-pattern-lab
locale: en
title: "Turing Pattern Lab"
slug: turing-pattern-lab
category: visual-experimental
description: "Explore reaction-diffusion patterns by adjusting parameters in real time."
createdAt: "2026-06-18"
updatedAt: "2026-12-16"
status: active
tags: ["React","TypeScript","Canvas","MediaPipe","Three.js"]
featured: false
appUrl: https://turing-pattern-lab.vercel.app/
githubUrl: https://github.com/Bamboosato/turing-pattern-lab
access: open
usageFeatures: ["on-device-processing","no-registration"]
usageNote: "Reaction-diffusion rendering runs on your device. Optional camera reflections and face, audio and motion controls need supported features and permissions. Eye interaction in 2D downloads a face detection model using a network connection. Camera reflections in 3D do not need that model."
heroImage:
  src: /apps/turing-pattern-lab/hero.webp
  alt: "Illustration of a Zebra pattern generated with the implemented Gray-Scott simulation, alongside Feed 0.0220 and Kill 0.0510 settings in dark green and pale cream."
  width: 1600
  height: 900
---

## Overview

Adjust parameters such as Feed and Kill to observe reaction-diffusion patterns. Change colors and scale, then disturb the pattern through on-screen input.

## Key features

- Real-time rendering with parameter, color, and scale controls
- Touch drawing, randomized seeds, and play/pause
- PNG saving, local presets, and motion/audio/face input in supported environments

## Design and usage

View the same 2D reaction–diffusion pattern on six shapes: Terrain, Torus, Sphere, Cylinder, Capsule and Torus Knot. Switch using thumbnails or the previous and next buttons. You can also draw directly in the 3D views. Choose from nine surface finishes. Presets save settings, not the current pattern.

On supported devices, turn on Camera Reflection in a 3D view to reflect live camera video on the surface and adjust its strength and blur. The camera is off by default and requires permission. The video is processed on the device and excluded from saved PNGs. This is separate from eye interaction in 2D.

Beyond manual controls, supported devices can use sensors, sound, or face movement as input. These inputs are optional and depend on browser capabilities and permissions.

## Technologies

React, TypeScript, and Canvas provide the app, with Three.js for 3D views and MediaPipe Face Landmarker for face input.
