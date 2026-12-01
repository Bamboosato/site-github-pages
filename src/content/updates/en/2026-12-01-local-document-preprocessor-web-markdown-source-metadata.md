---
updateId: "local-document-preprocessor-web-markdown-source-metadata-2026-12-01"
appId: "local-document-preprocessor"
locale: "en"
date: "2026-12-01"
title: "Create Markdown from web pages with source details"
---

The Web page workspace extracts content from public HTTPS pages that do not require sign-in. Preview, copy, or download the Markdown. Pages that require sign-in or JavaScript execution are unsupported.

Downloads include the source URL, title, retrieval time, and available details such as authors and publication dates in YAML frontmatter. Copying includes them by default and can be switched to body only. Query strings are omitted from saved source URLs by default; you can choose to include them before conversion. This setting does not remove query strings from the URL used to fetch the page.

File conversion still runs in the browser, but web extraction sends the entered URL to LDP’s fetch API and needs a network connection. Offline use is limited to File mode after initial online preparation.
