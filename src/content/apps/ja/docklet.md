---
appId: docklet
locale: ja
title: "Docklet"
slug: docklet
category: utilities
description: "Windowsにインストール済みのChrome PWAをまとめて登録し、タスクバーから開くデスクトップランチャー。"
createdAt: "2026-11-30"
updatedAt: "2026-11-30"
status: active
tags: ["Tauri v2","Rust","React","TypeScript"]
featured: false
githubUrl: https://github.com/Bamboosato/Docklet
access: unknown
usageFeatures: []
usageNote: "Windows向けのデスクトップアプリです。Chromeにインストール済みのPWAを対象とし、GitHub ReleasesでWindows x64向けインストーラーを配布しています。各PWAのログイン・通信条件はリンク先サービスに従います。"
---

## 概要

Windowsにインストール済みのChrome PWAを探してまとめて登録し、タスクバーから開くためのデスクトップツールです。

## 主な機能

- インストール済みのChrome PWAを検出し、未登録のアプリを一括追加
- 登録したアプリをタスクバーにピン留めしたDockletから起動
- すでに該当のウィンドウが開いていれば、通常はそのウィンドウに切り替え
- 選んだアプリをタスクバーの右クリックメニュー（Jump List）に表示

## 特徴

Chrome PWAを一か所から開けるように整理できます。アプリごとに常に新しいウィンドウで開く設定もあります。

[GitHub Releasesのv0.1.0](https://github.com/Bamboosato/Docklet/releases/tag/v0.1.0)でWindows x64向けインストーラーを配布しています。

## 技術構成

Tauri v2・Rust・React・TypeScriptを使用し、Windowsのウィンドウ操作とJump Listに連携します。
