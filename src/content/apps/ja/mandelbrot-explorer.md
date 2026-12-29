---
appId: mandelbrot-explorer
locale: ja
title: "Fractal Explorer"
slug: mandelbrot-explorer
category: visual-experimental
description: "マンデルブロ集合とジュリア集合を並べて拡大し、選んだ点による形の変化を観察するブラウザーアプリ。"
createdAt: "2026-12-04"
updatedAt: "2026-12-07"
status: active
tags: ["Next.js", "React", "TypeScript", "WebGL", "Firebase Hosting"]
featured: false
appUrl: https://mandelbrot-explorer-b7701.web.app/
githubUrl: https://github.com/Bamboosato/mandelbrot-explorer
access: open
usageFeatures: ["no-registration"]
usageNote: "アカウント登録なしで探索できます。お気に入りはこのブラウザー内に保存します。描画にはWebGLに対応したブラウザーが必要です。"
---

## 概要

マンデルブロ集合とジュリア集合を並べて拡大し、マンデルブロ側で選んだ点に応じてジュリア集合の変化を観察できるブラウザーアプリ。プリセットや、このブラウザー内のお気に入り保存を使って探索できます。

## 主な機能

- マンデルブロ集合とジュリア集合の分割表示と拡大・移動
- マンデルブロ側での点の選択によるジュリア集合の変化
- プリセットからの移動と、お気に入りの保存・呼び出し
- カラーパレットの選択と反復回数の調整

## 特徴

同じ点に対応するジュリア集合を並べて観察しながら、形や色の変化を楽しめます。お気に入りは探索した表示に戻るために使えます。

## 技術構成

Next.js、React、TypeScript、WebGLで構成し、Firebase Hostingで公開しています。
