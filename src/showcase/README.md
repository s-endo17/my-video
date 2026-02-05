# Showcase Demo Video

remotion-scenesのデモムービー。ProScenesを直接インポートするのではなく、参考にして独立したコンポーネントとして作り直す。

## 構成

- **最初のシーン**: 3秒 (90フレーム)
- **中間シーン**: 2秒 (60フレーム) × 4
- **エンディング**: 3秒 (90フレーム)

計14秒 (420フレーム)

## シーン一覧

| # | シーン | 参考元 | Duration | 狙い |
|---|--------|--------|----------|------|
| 1 | SplitFlapScene | Roller_SplitFlap | 3秒 | 冒頭インパクト、空港掲示板風 |
| 2 | CyberpunkScene | Theme_Cyberpunk | 2秒 | 派手さ、ネオン＋グリッチ |
| 3 | FireworksScene | Particle_Fireworks | 2秒 | 華やかさ |
| 4 | InkSplashScene | Liquid_InkSplash | 2秒 | 新しさ、墨汁風 |
| 5 | GaugeScene | Data_Gauge | 2秒 | 実用性アピール |
| 6 | EndingScene | (オリジナル) | 3秒 | "201+ Professional Motion Scenes" |

## ディレクトリ構成

```
src/showcase/
├── README.md              # このファイル
├── constants.ts           # 色、フォント、ユーティリティ
├── HighlightShowcase.tsx  # メインコンポジション
└── scenes/
    ├── index.ts
    ├── SplitFlapScene.tsx
    ├── CyberpunkScene.tsx
    ├── FireworksScene.tsx
    ├── InkSplashScene.tsx
    ├── GaugeScene.tsx
    └── EndingScene.tsx
```

## 作成方針

- `acli-promo/` と同じ構造で作成
- ProScenesのコードを参考にするが、そのままコピーではなく独立したコードとして作り直す
- showcaseに適した形でカスタマイズ

## レンダリング

```bash
pnpm remotion render src/index.ts HighlightShowcase out/highlight-preview.mp4
```
