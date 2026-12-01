---
appId: markdown-knowledge-board
locale: ja
title: "Markdown Knowledge Board"
slug: markdown-knowledge-board
category: utilities
description: "Markdownのメモを整理し、検索・編集・プレビュー・出力まで行うノートアプリ。"
createdAt: "2026-07-09"
updatedAt: "2026-12-01"
status: active
tags: ["React","TypeScript","IndexedDB","Markdown"]
featured: true
appUrl: https://markdown-knowledge-board.vercel.app/
githubUrl: https://github.com/Bamboosato/markdown-knowledge-board
access: open
usageFeatures: ["on-device-processing","no-registration","offline-after-setup"]
usageNote: "オフラインで編集・保存を使うには、初回オンライン利用時にアプリ内のオフライン準備を完了してください。任意のGitHub・Google Drive連携には、対応するアカウントでの認証と通信が必要です。クラウドバックアップはブラウザーで暗号化して送信します。Google DriveへのMarkdown出力は、暗号化されていない.mdファイルとして送信します。"
heroImage:
  src: /apps/markdown-knowledge-board/hero.webp
  alt: "架空のノート一覧とタグ、選択中のMarkdownノートの見出し・チェックリストのプレビューを表す図案。"
  width: 1600
  height: 900
---

## 概要

Markdownファイルを取り込み、タグや検索で整理しながら編集できます。ブラウザーに保存したノートをプレビューし、印刷・PDFやスライドとして利用できます。

## 主な機能

- 複数Markdownの入出力、本文・タイトル検索、タグ管理
- CodeMirror編集、タスクチェック、MermaidとMarpの表示
- JSONバックアップ、印刷／PDF
- 任意のGitHub・Google Drive連携による暗号化クラウドバックアップ・復元
- 選択中ノートをGoogle Driveで選んだフォルダーへMarkdown出力

## プレビューを残したまま外部リンクを開く

Markdownプレビュー内の外部リンクは別に開き、元のノート画面を残したまま参照できます。ポインターを重ねるかキーボードでフォーカスするとリンク先を確認でき、Escで表示を閉じられます。

## ノートを長押しして並べ替え

ピン留め済みとその他のノートは、それぞれのグループ内でカードを長押ししてドラッグすると並べ替えられます。並び順はブラウザーに保存され、JSONバックアップや暗号化クラウドバックアップで復元できます。並べ替えだけではノートの更新日時は変わりません。

## 取り込み後の選択

Markdown／テキストを新規ノートとして取り込むと、最初に保存に成功したノートが自動で選択されます。自動選択は、取り込みの開始時と完了時の両方で、未保存の変更や入力途中のタグがなく、保存処理中でもない場合に限ります。取り込み中にノートの選択・編集・保存を行った場合は、その操作を優先して自動選択しません。

Edit／Previewの表示や検索・タグの絞り込みは維持されます。選択されたノートが絞り込み条件に合わない場合、そのカードは絞り込みを解除するまで一覧に表示されません。

## メタデータの読み込みと編集

YAMLフロントマターとMetadataの処理に、展開後の要素数10,000、文字列とキーの合計1,000,000文字の上限を設けています。循環参照や上限を超える展開はエラーとして拒否します。Metadataでは複数フィールドの合計も検査し、問題がある間はApplyできません。上限内の小さなYAMLエイリアスは利用できます。

## 印刷とPDF保存

アプリ内の印刷／PDF出力では、長いコードやURLを折り返し、表や大きなブロックのページ分割を調整します。Styled出力では、A4／Letter、縦／横向き、表紙、目次を選べます。Mermaid図を含む場合は印刷時に図／ソースコードを選択でき、図は縦横比を保って印刷領域に収めます。縦長画像は必要に応じて印刷用に分割します。PDF保存にはブラウザー／OSの印刷画面を使い、保存前に文字の読みやすさとページ設定をプレビューで確認してください。

## Local MCP連携

任意のLocal MCP連携では、PC側のセットアップとアプリ内での明示的な接続により、Codexから新しいMarkdownノートを保存できます。さらに、Local MCP → Note accessで「Allow reading and updating notes」を有効にすると、Codexが既存ノートを検索・取得・更新できます。取得した本文はCodexへ渡されます。PC間の自動同期とは別の機能です。

WindowsのChromeまたはEdgeでは、Local MCPの「Use this profile for saves」から保存先を任意で登録できます。対応するWindowsランタイムを準備し、初回接続コードを入力して「Find profiles」でブラウザープロファイルを選び、「Register save destination」で登録します。自動起動を有効にすると、エージェントへ明示的に保存を依頼したときに登録先を開けます。保存先を変更しても既存ノートは移動せず、プロファイル間の同期も行いません。

既存ノートの読み取り・更新を許可すると、条件に合うノートのCustom metadataを、対象と変更内容のプレビュー後にまとめて変更できます。キーがない場合だけ追加するAdd、既存キーだけを更新するUpdate、既存なら更新・なければ追加するUpsert、キーと値を削除するRemoveに対応します。Removeはノート自体を削除しません。削除にはローカルMCPサービスとアプリの両方が対応している必要があります。[Windows Setup v1.5.0](https://github.com/Bamboosato/markdown-knowledge-board/releases/tag/mkb-windows-setup-v1.5.0)と[導入手順](https://github.com/Bamboosato/markdown-knowledge-board/blob/6b8f4f25f1b3bb7931195db6614a4a5e672a16f2/tools/local-mcp/windows/README.md)を参照し、更新後はCodexを再起動してアプリを更新・再接続してください。

## 特徴

通常のノートはIndexedDBに保存し、初回準備後はPWAのオフライン利用にも対応します。Google Drive連携では、バックアップ・復元とMarkdown出力を手動で行います。Google Drive連携には[独自ドメインのアプリ](https://mkb.bamboosato.com/)をご利用ください。

## 技術構成

React・TypeScript、CodeMirror、IndexedDB、Mermaid、Marpを使用します。
