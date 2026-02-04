/**
 * UltimateMotion - ユーティリティ
 * 
 * アニメーション関連のヘルパー：
 * - カスタムイージング関数
 * - スプリング設定
 * - アニメーションヘルパー
 * - カラーパレット
 * - タイポグラフィ設定
 */

import { Easing, interpolate, spring } from "remotion";

// ===================
// カスタムイージング
// ===================
export const EASE = {
  // 標準
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  inOut: Easing.bezier(0.87, 0, 0.13, 1),
  
  // スムーズ
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
  smoothOut: Easing.bezier(0, 0, 0.2, 1),
  smoothIn: Easing.bezier(0.4, 0, 1, 1),
  
  // ドラマチック
  dramatic: Easing.bezier(0.6, 0.01, 0.05, 0.95),
  dramaticOut: Easing.bezier(0.19, 1, 0.22, 1),
  
  // オーバーシュート
  overshoot: Easing.bezier(0.34, 1.56, 0.64, 1),
  overshootStrong: Easing.bezier(0.68, -0.6, 0.32, 1.6),
  
  // スナップ
  snap: Easing.bezier(0.25, 0.1, 0.25, 1),
  snapStrong: Easing.bezier(0.075, 0.82, 0.165, 1),
  
  // エラスティック
  elastic: Easing.bezier(0.68, -0.55, 0.265, 1.55),
  
  // バウンス風
  bounce: Easing.bezier(0.34, 1.56, 0.64, 1),
};

// ===================
// スプリング設定
// ===================
export const SPRING = {
  // ソフト（ゆっくり、なめらか）
  soft: { damping: 20, stiffness: 80 },
  
  // デフォルト
  default: { damping: 15, stiffness: 120 },
  
  // スナッピー（素早く、シャープ）
  snappy: { damping: 12, stiffness: 200 },
  
  // バウンシー（弾む）
  bouncy: { damping: 8, stiffness: 150, overshootClamping: false },
  
  // スティッフ（硬い、即座に）
  stiff: { damping: 25, stiffness: 300 },
  
  // スロー（遅い、重い）
  slow: { damping: 30, stiffness: 50 },
  
  // エラスティック
  elastic: { damping: 5, stiffness: 100, overshootClamping: false },
};

// ===================
// カラーパレット
// ===================
export const COLORS = {
  // ベース
  black: "#000000",
  white: "#ffffff",
  
  // グレースケール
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
  
  // アクセント
  accent: {
    primary: "#ff3d00",    // オレンジレッド
    secondary: "#00ff88",  // ネオングリーン
    tertiary: "#6366f1",   // インディゴ
    cyan: "#00d4ff",       // シアン
    magenta: "#ff00ff",    // マゼンタ
    yellow: "#ffdd00",     // イエロー
  },
  
  // グラデーション用
  gradient: {
    sunset: ["#ff512f", "#dd2476"],
    ocean: ["#2193b0", "#6dd5ed"],
    purple: ["#8e2de2", "#4a00e0"],
    fire: ["#f12711", "#f5af19"],
    neon: ["#00ff88", "#00d4ff"],
    dark: ["#0a0a0a", "#1a1a2e"],
  },
};

// ===================
// アニメーションヘルパー
// ===================

// スタガー遅延計算
export const staggerDelay = (index: number, baseDelay: number = 0, staggerAmount: number = 5) => {
  return baseDelay + index * staggerAmount;
};

// 補間ヘルパー（クランプ付き）
export const lerp = (
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number],
  easing = EASE.out
) => {
  return interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

// 不透明度フェードイン
export const fadeIn = (frame: number, start: number, duration: number = 20) => {
  return lerp(frame, [start, start + duration], [0, 1]);
};

// 不透明度フェードアウト
export const fadeOut = (frame: number, start: number, duration: number = 20) => {
  return lerp(frame, [start, start + duration], [1, 0]);
};

// スライドイン（方向指定）
export const slideIn = (
  frame: number,
  start: number,
  duration: number = 30,
  direction: "left" | "right" | "up" | "down" = "left",
  distance: number = 100
) => {
  const progress = lerp(frame, [start, start + duration], [0, 1]);
  
  const offsets = {
    left: { x: -distance * (1 - progress), y: 0 },
    right: { x: distance * (1 - progress), y: 0 },
    up: { x: 0, y: -distance * (1 - progress) },
    down: { x: 0, y: distance * (1 - progress) },
  };
  
  return offsets[direction];
};

// マスクリビール進捗
export const maskReveal = (
  frame: number,
  start: number,
  duration: number = 25,
  easing = EASE.out
) => {
  return lerp(frame, [start, start + duration], [0, 100], easing);
};

// スプリングアニメーション（簡易）
export const springValue = (
  frame: number,
  fps: number,
  delay: number = 0,
  config = SPRING.default
) => {
  return spring({
    frame: frame - delay,
    fps,
    config,
  });
};

// ループアニメーション（サイン波）
export const oscillate = (
  frame: number,
  frequency: number = 0.05,
  amplitude: number = 1,
  phase: number = 0
) => {
  return Math.sin(frame * frequency + phase) * amplitude;
};

// パルスアニメーション
export const pulse = (
  frame: number,
  frequency: number = 0.1,
  minValue: number = 0.8,
  maxValue: number = 1
) => {
  const sin = Math.sin(frame * frequency);
  return interpolate(sin, [-1, 1], [minValue, maxValue]);
};

// ===================
// タイポグラフィ
// ===================
export const TYPOGRAPHY = {
  // フォントファミリー
  family: {
    primary: "Inter, sans-serif",
    mono: "JetBrains Mono, monospace",
  },
  
  // フォントサイズ
  size: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 18,
    xl: 24,
    "2xl": 32,
    "3xl": 48,
    "4xl": 64,
    "5xl": 80,
    "6xl": 100,
    "7xl": 140,
    "8xl": 180,
    hero: 220,
  },
  
  // フォントウェイト
  weight: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  
  // レタースペーシング
  tracking: {
    tighter: -4,
    tight: -2,
    normal: 0,
    wide: 2,
    wider: 4,
    widest: 8,
  },
  
  // ラインハイト
  leading: {
    none: 1,
    tight: 1.1,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// ===================
// レイアウトヘルパー
// ===================
export const LAYOUT = {
  // 余白
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 40,
    xl: 60,
    "2xl": 80,
    "3xl": 120,
  },
  
  // 画面サイズ
  screen: {
    width: 1280,
    height: 720,
  },
  
  // セーフエリア
  safeArea: {
    horizontal: 60,
    vertical: 50,
  },
};

// ===================
// ビート/リズム同期
// ===================
export const BEAT = {
  // BPMからフレーム数を計算
  bpmToFrames: (bpm: number, fps: number) => {
    return (60 / bpm) * fps;
  },
  
  // フレームがビート上かどうか
  isOnBeat: (frame: number, beatFrames: number, tolerance: number = 2) => {
    return frame % beatFrames < tolerance;
  },
  
  // ビート番号を取得
  getBeatNumber: (frame: number, beatFrames: number) => {
    return Math.floor(frame / beatFrames);
  },
  
  // 次のビートまでのフレーム数
  framesToNextBeat: (frame: number, beatFrames: number) => {
    return beatFrames - (frame % beatFrames);
  },
};

// ===================
// 3D変換ヘルパー
// ===================
export const transform3D = {
  // perspective付きの回転
  rotateY: (degrees: number, perspective: number = 1000) => ({
    transform: `perspective(${perspective}px) rotateY(${degrees}deg)`,
    transformStyle: "preserve-3d" as const,
  }),
  
  rotateX: (degrees: number, perspective: number = 1000) => ({
    transform: `perspective(${perspective}px) rotateX(${degrees}deg)`,
    transformStyle: "preserve-3d" as const,
  }),
  
  // 奥行きを持った移動
  translateZ: (z: number, perspective: number = 1000) => ({
    transform: `perspective(${perspective}px) translateZ(${z}px)`,
    transformStyle: "preserve-3d" as const,
  }),
};
