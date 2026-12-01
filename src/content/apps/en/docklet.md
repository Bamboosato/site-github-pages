---
appId: docklet
locale: en
title: "Docklet"
slug: docklet
category: utilities
description: "A Windows desktop launcher that adds installed Chrome PWAs in bulk and opens them from the taskbar."
createdAt: "2026-11-30"
updatedAt: "2026-11-30"
status: active
tags: ["Tauri v2","Rust","React","TypeScript"]
featured: false
githubUrl: https://github.com/Bamboosato/Docklet
access: unknown
usageFeatures: []
usageNote: "A Windows desktop app for PWAs already installed in Chrome. A Windows x64 installer is available from GitHub Releases. Each PWA follows its own service’s sign-in and network requirements."
---

## Overview

A Windows desktop launcher that finds installed Chrome PWAs, adds them in bulk, and opens them from the taskbar.

## Key features

- Find installed Chrome PWAs and add unregistered apps in bulk
- Open registered apps through Docklet pinned to the taskbar
- Normally switch to an existing matching window if one is already open
- Show selected apps in the taskbar’s right-click menu (Jump List)

## Design and usage

Organize Chrome PWAs so you can open them from one place. Each app also has an option to always open a new window.

A Windows x64 installer is available from [v0.1.0 on GitHub Releases](https://github.com/Bamboosato/Docklet/releases/tag/v0.1.0).

## Technologies

Built with Tauri v2, Rust, React, and TypeScript, with Windows window management and Jump List integration.
