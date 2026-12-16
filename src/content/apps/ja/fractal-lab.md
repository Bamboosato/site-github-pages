---
appId: fractal-lab
locale: ja
title: "Fractal Lab"
slug: fractal-lab
category: visual-experimental
description: "マンデルブロ集合とジュリア集合を拡大し、点の選択と着色でフラクタルを探索。"
createdAt: "2026-12-03"
updatedAt: "2026-12-08"
status: active
tags: ["React","TypeScript","Vite","WebGL2","PWA"]
featured: false
sample: false
version: "v0.60"
appUrl: https://fractal-lab-blue.vercel.app/
githubUrl: https://github.com/Bamboosato/fractal-lab
access: open
usageFeatures: ["on-device-processing","no-registration"]
usageNote: "ログイン不要で探索できます。描画や測定値は端末内で処理します。アプリの取得や更新確認には通信を使います。利用できる描画品質やPNGの寸法は、描画方式と端末の条件に応じて変わります。"
---

## 概要

マンデルブロ集合とジュリア集合を拡大して探索し、マンデルブロ上で選んだ点に応じてジュリア集合の変化を比べられます。着色や描画品質を変更し、描画をPNGで保存できます。

## 主な機能

- Explorerでマンデルブロ集合とジュリア集合を切り替え、移動・拡大縮小
- Linkでマンデルブロ上の点とジュリアの定数を連動させ、両方の変化を比較
- パレットや描画品質の調整、Explorerの描画をPNGで保存

## 特徴

Explorerでひとつの集合を探索し、Linkでは2つの集合を見比べられます。描画方式と端末に応じた品質を選びながら、フラクタルの形や色の違いを観察できます。

## 技術構成

React・TypeScript・Viteで構成し、WebGL 2による描画とPWAの仕組みを備えています。
