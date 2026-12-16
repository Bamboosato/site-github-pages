---
appId: turing-pattern-lab
locale: ja
title: "Turing Pattern Lab"
slug: turing-pattern-lab
category: visual-experimental
description: "反応拡散のパラメータを調整し、生まれる模様をリアルタイムに楽しむ実験。"
createdAt: "2026-06-18"
updatedAt: "2026-12-16"
status: active
tags: ["React","TypeScript","Canvas","MediaPipe","Three.js"]
featured: false
appUrl: https://turing-pattern-lab.vercel.app/
githubUrl: https://github.com/Bamboosato/turing-pattern-lab
access: open
usageFeatures: ["on-device-processing","no-registration"]
usageNote: "反応拡散の描画は端末内で行います。カメラ反射や顔・音・端末の動きを使う追加操作では、対応機能や権限が必要です。2Dの目での操作では顔検出モデルの取得に通信を使います。3Dのカメラ反射には顔検出モデルは不要です。"
heroImage:
  src: /apps/turing-pattern-lab/hero.webp
  alt: "実装のGray-Scott計算で作ったZebra模様とFeed 0.0220・Kill 0.0510の設定を表す図案。配色は深緑と淡いクリーム。"
  width: 1600
  height: 900
---

## 概要

Feed・Killなどのパラメータを変更し、反応拡散から生まれる模様を観察できます。色やスケールを調整し、画面への入力で模様を変化させます。

## 主な機能

- リアルタイム描画とパラメータ・色・スケールの調整
- タッチでの描画、seedのランダム化、再生／停止
- PNG保存とローカルプリセット、対応環境での動き・音・顔による操作

## 特徴

同じ2Dの反応拡散模様を、地形・トーラス・球体に加え、円柱・カプセル・トーラス結び目の計6形状に表示できます。サムネイルや前後ボタンで切り替えられます。3D表示でも直接描画できます。Surfaceで9種の質感を選べます。プリセットは設定を保存し、描いた模様自体は保存しません。

3D表示では、対応環境でCameraのReflectionをオンにすると、カメラ映像を表面の反射として表示でき、強さとぼかしを調整できます。カメラは初期状態オフで、権限が必要です。映像は端末内で処理し、保存するPNGには含めません。2Dの目での操作（Eye interaction）とは別です。

手動調整に加え、対応する端末ではセンサーや音、顔の動きを入力にできます。これらの入力は任意で、ブラウザーの対応と権限の許可に依存します。

## 技術構成

React・TypeScriptとCanvasで構成し、3D表示にはThree.js、顔を使う操作にはMediaPipe Face Landmarkerを使用します。
