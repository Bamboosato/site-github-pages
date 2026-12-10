---
appId: secure-sync-memo
locale: ja
title: "Secure Sync Memo"
slug: secure-sync-memo
category: utilities
description: "Googleログインとパスフレーズで使う、本文をブラウザーで暗号化してFirebaseに保存する個人用Markdownメモ。"
createdAt: "2026-11-27"
updatedAt: "2026-12-10"
status: active
tags: ["React","TypeScript","Firebase","PWA"]
featured: false
appUrl: https://memo.bamboosato.com/
githubUrl: https://github.com/Bamboosato/secure-sync-memo
access: login-required
usageFeatures: []
usageNote: "Googleアカウントでログインし、パスフレーズで開く個人用のMarkdownメモです。本文はブラウザーで暗号化してからFirebaseに保存され、タイトル・タグ・日時などは暗号化されません。本人の複数端末で使う設計で、メモの共有機能はありません。初回利用と同期には通信が必要です。"
---

## 概要

自分の端末間で個人用のMarkdownメモを整理するアプリです。Googleアカウントでログインし、パスフレーズでメモを開きます。

## 主な機能

- Markdownの編集とプレビュー
- タイトル・タグによる検索と絞り込み
- ピン留めと、ピン留め済み・その他のメモそれぞれのグループ内での並べ替え
- プレビューでのチェックリスト操作と、上部のコピーボタンからの本文コピー
- 削除したメモをゴミ箱で確認・復元
- 対応するOS・ブラウザーでインストールしたPWAへの、共有メニューからのテキスト取り込み

スマートフォンでメモを編集中にアプリの「一覧」を押すと、未保存の変更がある場合に確認が出ます。通常は編集を続ける、変更を破棄して戻る、保存して戻るを選べます。

スマートフォンのメモのプレビューで、左右にスワイプするか前後のボタンを押すと、一覧の順にメモを切り替えられます。編集中のスワイプでは切り替わりません。

## 特徴

メモ本文は端末のブラウザーで暗号化してからFirebaseに保存します。タイトル・タグ・日時などのメタデータは暗号化されません。本人の複数端末で使う設計で、メモを他の人と共有する機能はありません。

初回利用と同期には通信が必要です。

OSの共有メニューから受け取ったテキストは、ログインとロック解除後に新しい下書きとして開きます。通常は保存前の下書きになるため、内容を確認して保存してください。受け取りには対応環境とPWAのインストールが必要です。ほかの人へのメモ共有やLINE連携ではありません。

## 技術構成

React・TypeScript・Firebaseを使用し、PWAの仕組みとブラウザーのWeb Crypto APIを備えています。
