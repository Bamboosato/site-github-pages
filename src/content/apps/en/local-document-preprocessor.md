---
appId: local-document-preprocessor
locale: en
title: "Local Document Preprocessor"
slug: local-document-preprocessor
category: utilities
description: "Convert documents and JSON in the browser, or use a network connection to create Markdown from public web pages with source details."
createdAt: "2026-08-06"
updatedAt: "2026-12-01"
status: active
tags: ["React","TypeScript","WebAssembly","PDFium"]
featured: true
appUrl: https://local-document-preprocessor.vercel.app/
githubUrl: https://github.com/Bamboosato/local-document-preprocessor
access: open
usageFeatures: ["on-device-processing","no-registration"]
usageNote: "On-device processing and offline use apply only to File mode. Selected documents, JSON, and conversion results are processed in your browser. The initial load requires a network connection; File mode can be used offline after the app has loaded and required static assets have finished caching. Web page mode sends the entered URL to LDP’s fetch API and needs a network connection. Inputs and results are not stored in the app and are cleared when you reload or close the tab. Optional Windows Local MCP integration requires separate setup and supports explicit save requests to an already connected Markdown Knowledge Board."
heroImage:
  src: /apps/local-document-preprocessor/hero.webp
  alt: "Concept illustration of converting headings, text, and a list from a fictional DOCX preparation note into Markdown and plain text."
  width: 1600
  height: 900
---

## Overview

Convert Word, PowerPoint, Excel, OpenDocument, RTF, EPUB, CSV, and text-based PDFs into Markdown or plain text for further work.

## Key features

- Extract content from public HTTPS pages and preview, copy, or download Markdown with source details
- Queued document processing with per-file settings
- PDF page, slide, and sheet selection
- Markdown/text downloads and document metadata
- Convert an entire JSON document or one selected array or object into item tables, list tables, or Mermaid text

## Create Markdown from web pages with source details

In the Web page workspace, enter the URL of a public HTTPS page that does not require sign-in to extract its content, then preview, copy, or download the Markdown. Pages that require sign-in or JavaScript execution are unsupported. The entered URL is sent to LDP’s fetch API, so a network connection is required. Compare the extracted content with the original page before using it.

Source details show the source URL, title, and retrieval time, plus available information such as authors, publication and modification dates, and site name. Markdown downloads include these details in YAML frontmatter. Markdown copying includes them by default; turn off the option to include source details to copy only the body.

Query strings are omitted from saved source URLs by default. To include them, change the source URL saving setting before conversion. This setting applies to saved source details; it does not remove the query string from the URL used to fetch the page.

## Design and usage

Convert just the direct elements you select from a JSON array. Tables and Mermaid diagrams preserve their original order and array positions. Choose a top-down (default) or left-to-right Mermaid layout; the selected direction is retained in Markdown and plain-text output.

JSON is parsed in the browser and exported as Markdown or plain text. The offline cache stores static app assets, not input documents or conversion results. Input size, depth, node count, and output-format limits apply.

In File mode, documents are processed in the browser without persistent document storage. PDF output is checked against an independent extraction path. OCR and PII masking are outside its scope, and image-only scanned PDFs are unsupported. Review converted output before use.

## Use a local Windows agent

After setting up the optional Local MCP integration, an agent on the same Windows PC can convert selected documents to Markdown. For example, convert selected pages of a text-based PDF into a new note with quality annotations. OCR is outside its scope.

To explicitly request a save to Markdown Knowledge Board, first open MKB on the same PC and connect Local MCP in your usual browser profile. LDP does not connect MKB automatically. Setup requires Node.js 24 and locally built assets, among other prerequisites. Download the setup and registration guide as Markdown from the [About page](https://ldp.bamboosato.com/?page=about).

PWA updates reuse previously downloaded static files when they match the new version's verification requirements. This does not cache input documents or conversion results, and does not guarantee update speed or network savings.

## Technologies

React, TypeScript, anydoc WebAssembly, and PDFium support document processing in Workers.
