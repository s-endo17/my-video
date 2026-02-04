/**
 * ACLI Promo - 共通定義
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { Easing, interpolate } from "remotion";

// フォント
const { fontFamily: interFont } = loadInter();
const { fontFamily: monoFont } = loadJetBrainsMono();
const { fontFamily: poppinsFont } = loadPoppins();

export const FONTS = {
  inter: interFont,
  mono: monoFont,
  poppins: poppinsFont,
};

// ACLIブランドカラー
export const C = {
  // メインカラー
  primary: "#10b981",      // エメラルドグリーン - ACLIのブランドカラー
  secondary: "#6366f1",    // インディゴ - コード/テック感
  accent: "#f59e0b",       // アンバー - ハイライト
  
  // 状態カラー
  success: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",
  
  // ニュートラル
  black: "#0a0a0a",
  white: "#fafafa",
  gray: {
    50: "#fafafa",
    100: "#f4f4f5",
    200: "#e4e4e7",
    300: "#d4d4d8",
    400: "#a1a1aa",
    500: "#71717a",
    600: "#52525b",
    700: "#3f3f46",
    800: "#27272a",
    900: "#18181b",
    950: "#09090b",
  },
  
  // ターミナル
  terminal: {
    bg: "#0d1117",
    border: "#30363d",
  },
};

// イージング関数
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  inOut: Easing.bezier(0.87, 0, 0.13, 1),
  overshoot: Easing.bezier(0.34, 1.56, 0.64, 1),
  elastic: Easing.bezier(0.68, -0.55, 0.265, 1.55),
  snap: Easing.bezier(0.075, 0.82, 0.165, 1),
};

// ユーティリティ関数
export const lerp = (
  frame: number,
  range: [number, number],
  output: [number, number],
  easing?: (t: number) => number
) =>
  interpolate(frame, range, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// シーン設定（フレーム数 @ 30fps）- ナレーションタイミングに合わせて調整
export const SCENE = {
  title: { start: 0, duration: 222 },           // 0:00-0:07.4 (ナレーション 0-210)
  problem: { start: 222, duration: 274 },       // 0:07.4-0:16.5 (ナレーション 222-479)
  solution: { start: 496, duration: 194 },      // 0:16.5-0:23 (ナレーション 496-678)
  codeDemo: { start: 690, duration: 188 },      // 0:23-0:29.3 (ナレーション 690-867)
  features: { start: 878, duration: 162 },      // 0:29.3-0:34.7 (ナレーション 878-1032)
  install: { start: 1040, duration: 155 },      // 0:34.7-0:39.8 (ナレーション 1040-1180)
  ending: { start: 1195, duration: 210 },       // 0:39.8-0:46.8 (ナレーション 1195-1315 + 余韻)
};

// 総尺計算
export const TOTAL_DURATION = Object.values(SCENE).reduce(
  (sum, s) => Math.max(sum, s.start + s.duration),
  0
);
