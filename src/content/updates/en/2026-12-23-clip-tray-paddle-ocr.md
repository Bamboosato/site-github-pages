---
updateId: "clip-tray-paddle-ocr-2026-12-23"
appId: "clip-tray"
locale: "en"
date: "2026-12-23"
title: "ClipTray improves Japanese OCR for screenshots"
---

ClipTray uses PaddleOCR (PP-OCRv6) for Japanese and English and preprocesses screenshots to help recognize Japanese text. When you import an image or save an edit, automatic OCR uses the image supplied to the desktop browser before it resizes or compresses it for storage.

OCR prefers WebGPU and falls back to WASM. The first model download requires an internet connection. Review recognition results before using them.
