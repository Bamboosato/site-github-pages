---
updateId: "local-document-preprocessor-web-markdown-source-metadata-2026-12-01"
appId: "local-document-preprocessor"
locale: "ja"
date: "2026-12-01"
title: "Webページから出典付きMarkdownを作成"
---

「Webページ」でログイン不要の公開HTTPSページから本文を抽出し、Markdownを確認・コピー・ダウンロードできます。ログインやJavaScript実行が必要なページは対象外です。

ダウンロードには出典URL・タイトル・取得日時と、取得できた著者・公開日などをYAMLフロントマターで収録します。コピーは出典付きが既定で、本文だけにも切り替えられます。保存する出典URLのクエリは既定で省略し、変換前に含める設定へ変更できます。取得先へ送るURLからクエリを外す設定ではありません。

文書ファイルは従来どおりブラウザー内で処理しますが、WebページのURLはLDPの取得APIへ送信し、通信が必要です。オフライン利用は、初回オンライン準備を終えたファイルモードに限ります。
