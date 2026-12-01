---
appId: local-document-preprocessor
locale: ja
title: "Local Document Preprocessor"
slug: local-document-preprocessor
category: utilities
description: "文書・JSONはブラウザー内で変換し、公開Webページは通信して出典付きMarkdownを作成するツール。"
createdAt: "2026-08-06"
updatedAt: "2026-12-01"
status: active
tags: ["React","TypeScript","WebAssembly","PDFium"]
featured: true
appUrl: https://local-document-preprocessor.vercel.app/
githubUrl: https://github.com/Bamboosato/local-document-preprocessor
access: open
usageFeatures: ["on-device-processing","no-registration"]
usageNote: "端末内処理とオフライン利用の説明はファイルモードに限ります。選択した文書・JSONと変換結果はブラウザー内で処理します。初回はネットワーク接続が必要で、アプリの読み込みと必要な静的資産のキャッシュ完了後は、ファイルモードをオフラインでも利用できます。Webページモードは入力URLをLDPの取得APIへ送信するため、通信が必要です。入力や変換結果はアプリ内に保存せず、再読み込みやタブを閉じると消えます。任意のWindows Local MCP連携は別途セットアップが必要で、接続済みのMarkdown Knowledge Boardへの明示的な保存依頼に対応します。"
heroImage:
  src: /apps/local-document-preprocessor/hero.webp
  alt: "架空のDOCX準備メモの見出し・本文・箇条書きをMarkdownとプレーンテキストへ整える流れを表す図案。"
  width: 1600
  height: 900
---

## 概要

Word・PowerPoint・Excel・OpenDocument・RTF・EPUB・CSV・テキストを含むPDFなどを、後続作業で扱いやすいMarkdownまたはプレーンテキストへ変換します。

## 主な機能

- 公開HTTPSページの本文抽出と出典付きMarkdownの確認・コピー・ダウンロード
- 複数文書のキュー処理とファイルごとの出力設定
- PDFページ・スライド・シートの範囲選択
- Markdown／テキストのダウンロードと文書メタデータ
- JSON全体または一つの配列・オブジェクトを選び、項目表・一覧表・Mermaid形式へ変換

## Webページから出典付きMarkdownを作成

「Webページ」でログイン不要の公開HTTPSページのURLを入力すると、本文を抽出し、Markdownを確認・コピー・ダウンロードできます。ログインやJavaScript実行が必要なページは対象外です。入力URLはLDPの取得APIへ送信するため、ネットワーク接続が必要です。抽出結果は元のページと照合してから利用してください。

「出典情報」では出典URL・タイトル・取得日時と、取得できた著者・公開日・更新日・サイト名などを確認できます。Markdownのダウンロードには出典情報をYAMLフロントマターで収録します。Markdownコピーは出典付きが既定で、「出典情報を含める」をオフにすると本文だけに切り替えられます。

保存される出典URLのクエリ文字列は既定で省略します。必要な場合は、変換前に「出典URLの保存設定」で含めるよう指定できます。この設定は保存する出典情報のためのもので、ページを取得する際のURLからクエリを取り除くものではありません。

## 特徴

JSON配列の直下から必要な要素だけを選んで変換できます。表やMermaid構造図では元の順序と配列内の位置が保たれます。Mermaid構造図は上下（既定）と左右から選べ、Markdownとプレーンテキストの出力にも反映されます。

JSONはブラウザー内で解析し、Markdownまたはプレーンテキストで出力します。オフライン用のキャッシュに保存するのはアプリの静的資産で、入力文書や変換結果ではありません。入力サイズ・深さ・ノード数や出力形式ごとの上限があります。

ファイルモードでは文書処理をブラウザー内で行い、文書データを永続保存しない構成です。PDFは別の抽出処理と比較して結果を確認します。OCRや個人情報のマスキングは対象外で、スキャン画像だけのPDFには対応しません。変換結果は確認して利用してください。

## Windowsのローカルエージェントから利用

任意のLocal MCP連携を設定すると、同じWindows PCのエージェントから、選択した文書をMarkdownへ変換できます。たとえば、テキストを含むPDFの指定ページを変換し、品質注記とともに新しいノートへまとめられます。OCRは対象外です。

Markdown Knowledge Boardへの保存を明示的に依頼する場合は、同じPCでMKBを開き、普段使うブラウザープロファイルのLocal MCPを接続しておく必要があります。LDPがMKBを自動接続するものではありません。準備にはNode.js 24やローカルのビルド済み資産などが必要です。[Aboutページ](https://ldp.bamboosato.com/?page=about)から導入・登録手順をMarkdownでダウンロードできます。

PWAの更新では、過去に取得した静的ファイルが新しい版の検証条件に一致するときに再利用します。入力文書や変換結果をキャッシュする機能ではなく、更新速度や通信量を保証するものでもありません。

## 技術構成

React・TypeScript、anydocのWebAssembly、PDFiumを使用し、文書処理をWorkerへ分離しています。
