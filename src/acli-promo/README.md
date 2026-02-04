# ACLI Promo Video

**ACLI (Agent CLI)** のプロモーションビデオ - Remotion実装

## 概要

- **尺**: 約38秒 (1140フレーム @ 30fps)
- **解像度**: 1280x720
- **Composition ID**: `AcliPromoNew`

## プレビュー

```bash
# Remotion Studioを開く（すでに起動中なら不要）
nr dev

# Remotion Studio → "AcliPromoNew" を選択
```

## レンダリング

```bash
npx remotion render AcliPromoNew out/acli-promo-new.mp4
```

---

## 構成（7シーン）

| シーン | 時間 | 内容 | エフェクト |
|--------|------|------|-----------|
| 1. Title | 0:00-0:04 | ACLIロゴ登場 | Scramble + Neon Glow |
| 2. Problem | 0:04-0:10 | 従来MCPの課題 | Context Gauge + Glitch |
| 3. Solution | 0:10-0:17 | 1 Tool解決策 | Flash + Counter Animation |
| 4. Code Demo | 0:17-0:25 | TypeScriptコード | Typewriter + Syntax Highlight |
| 5. Features | 0:25-0:30 | 4機能カード | Spring Cards |
| 6. Install | 0:30-0:34 | npm install | Typewriter + Ripple |
| 7. Ending | 0:34-0:38 | ロゴ + CTA | Neon Glow + Particles |

## トランジション

- **Title → Problem**: Glitch Effect
- **Problem → Solution**: Flash (Primary)
- **Solution → Code**: Flash (Secondary)
- **Code → Features**: Flash (Accent)
- **Features → Install**: Flash (White)
- **Install → Ending**: Flash (Primary)

---

## ファイル構成

```
src/acli-promo/
├── README.md          # この文書
├── index.tsx          # メインコンポジション (AcliPromoNew)
├── constants.ts       # カラー、フォント、シーン設定
└── scenes/
    ├── TitleScene.tsx     # スクランブルロゴ + ネオン
    ├── ProblemScene.tsx   # Context消費の可視化
    ├── SolutionScene.tsx  # 100→1 カウントダウン
    ├── CodeDemoScene.tsx  # タイプライターコード
    ├── FeaturesScene.tsx  # 4機能カード
    ├── InstallScene.tsx   # npm install
    ├── EndingScene.tsx    # グローエンディング
    └── index.ts
```

---

## カラーパレット

| Name | Hex | Usage |
|------|-----|-------|
| `primary` | `#10b981` | エメラルドグリーン - ACLIブランド |
| `secondary` | `#6366f1` | インディゴ - テック/コード |
| `accent` | `#f59e0b` | アンバー - ハイライト |
| `success` | `#22c55e` | 成功状態 |
| `error` | `#ef4444` | 警告/エラー |

---

## 使用テンプレート (ProShowcaseAll参照)

- **Text_Scramble**: タイトルのデコード登場
- **Text_Neon**: グロー効果
- **Text_Typewriter**: コード入力
- **Shape_CircularProgress**: コンテキストゲージ
- **Data_StatsCards**: 機能カード
- **Trans_Glitch**: グリッチトランジション
- **Trans_Flash**: フラッシュトランジション
- **Effect_Glow**: エンディングのグロー

---

## カスタマイズ

### シーンの尺を変更

`constants.ts` の `SCENE` オブジェクトを編集:

```typescript
export const SCENE = {
  title: { start: 0, duration: 120 },     // 4秒
  problem: { start: 120, duration: 180 }, // 6秒
  // ...
};
```

### カラーを変更

`constants.ts` の `C` オブジェクトを編集:

```typescript
export const C = {
  primary: "#10b981",    // → 好みの色に変更
  secondary: "#6366f1",
  // ...
};
```

---

## 今後の改善案

- [ ] BGM追加
- [ ] ナレーション対応
- [ ] 日本語版
- [ ] 30秒ショートバージョン
