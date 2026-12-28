---
appId: secure-sync-memo
locale: en
title: "Secure Sync Memo"
slug: secure-sync-memo
category: utilities
description: "A personal Markdown notebook with Google sign-in and a passphrase, encrypting note bodies in the browser before saving them to Firebase."
createdAt: "2026-11-27"
updatedAt: "2026-12-28"
status: active
tags: ["React","TypeScript","Firebase","PWA"]
featured: false
appUrl: https://memo.bamboosato.com/
githubUrl: https://github.com/Bamboosato/secure-sync-memo
access: login-required
usageFeatures: []
usageNote: "A personal Markdown notebook that uses Google sign-in and a passphrase to unlock. Note bodies are encrypted in the browser before they are saved to Firebase; titles, tags, timestamps, and other metadata are not encrypted. It is designed for use across your own devices and does not support sharing notes. Initial use and synchronization require a network connection."
---

## Overview

Organize personal Markdown notes across your own devices. Sign in with a Google account and unlock your notes with a passphrase.

## Key features

- Markdown editing and preview
- Search and filtering by title and tags
- Pinning and reordering within each of the pinned and other notes groups
- Toggle checklists in preview and copy the note body using the top copy button
- Review and restore deleted notes from the trash
- Receive text from the system share menu in the installed PWA on supported operating systems and browsers

On desktop, use the top bar to save or edit a note and the button beside the search box to create one. Select the question mark in the header to see instructions and keyboard shortcuts. Use the left and right arrow keys to move between view tabs.

On a phone, the editor’s List button asks what to do with unsaved changes. In normal editing, you can keep editing, discard changes and return, or save and return.

On a phone, swipe left or right in a note preview, or use the previous/next buttons, to move through notes in list order. Swiping does not switch notes while editing.

## Design and usage

Note bodies are encrypted in your device’s browser before they are saved to Firebase. Titles, tags, timestamps, and other metadata are not encrypted. The app is designed for use across your own devices and does not support sharing notes with other people.

Initial use and synchronization require a network connection.

Text received from the system share menu opens as a new draft after sign-in and unlocking. It normally remains an unsaved draft, so review the contents and save it. Receiving shared text requires a supported environment and PWA installation. This does not share notes with other users or add LINE integration.

## Technologies

Built with React, TypeScript, and Firebase, with PWA mechanisms and the browser’s Web Crypto API.
