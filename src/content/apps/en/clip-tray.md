---
appId: "clip-tray"
locale: "en"
title: "ClipTray"
slug: "clip-tray"
category: "utilities"
description: "Temporarily store screenshots and reference images, organize them into groups, and reuse them with text extraction and simple editing."
updatedAt: "2026-12-25"
status: "active"
tags: ["React","TypeScript","IndexedDB","PaddleOCR","ONNX Runtime Web","PWA"]
featured: false
appUrl: "https://clip-tray.bamboosato.com/"
githubUrl: "https://github.com/Bamboosato/clip-tray"
access: "open"
usageFeatures: ["on-device-processing","no-registration"]
usageNote: "Designed for desktop browsers on Windows and macOS. No registration is required; images, notes, and extracted text are stored in the current browser without cloud sync. Initial loading and OCR resource downloads require a network connection. Image copying and PWA installation depend on browser support. Retention defaults to seven days; expired unpinned images are removed when the app starts or while it is running. Save important images elsewhere."
---

## Overview

Import screenshots and reference images by pasting, dropping files, or choosing files, then organize them into groups for reuse. Images are optimized in the browser and can be searched through notes and extracted text.

## Key features

- Create and reorder groups, move images, pin items, and search notes
- Japanese and English OCR plus barcode and QR-code reading, with review, editing, and copying of extracted text
- Drag a zoomed-in image to pan in the standard preview. You can also copy the image as a PNG or download it.
- Print the single saved image shown in the standard preview, including its note if present, using the toolbar or Ctrl/⌘+P, or save it as a PDF from the browser’s print dialog.
- Crop images and add rectangular or elliptical frames, arrows, mosaic blocks, or text; hold Shift while dragging with the ellipse tool to draw a perfect circle. Copy edits, save a new image, or overwrite the stored image
- Choose 24-hour, three-day, seven-day, 30-day, or unlimited retention and clear unpinned images in bulk

## Design and usage

Image processing and storage run in the browser. Automatic OCR is enabled by default and can be switched to manual operation. 

ClipTray uses PaddleOCR (PP-OCRv6) for Japanese and English and preprocesses screenshots to help recognize Japanese text. When you import an image or save an edit, automatic OCR uses the image supplied to the desktop browser before it resizes or compresses it for storage. Manual OCR may use the optimized image in storage.

OCR prefers WebGPU and falls back to WASM. The first model download requires an internet connection. Review recognition results before using them.

Show a QR code on the desktop receiver, then send an image from your phone and save it to the selected group in the desktop browser. Pairing requires an Internet connection. If a direct connection fails, try the same Wi-Fi network. The phone is a sender only; this is not cloud sync.

Pinning excludes images from expiry cleanup and the clear-unpinned action; it does not prevent individual deletion or deletion of an entire group. Imported images may be resized and compressed, so keep originals separately.

The app includes PWA installation and update notifications. Offline use depends on obtaining and caching the app assets and required OCR resources.

## Technologies

Built with React, TypeScript, Vite, IndexedDB/Dexie, Canvas, PaddleOCR (PP-OCRv6), ONNX Runtime Web, and ZXing WASM.
