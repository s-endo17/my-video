/**
 * Showcase Demo Video - 定数定義
 */

import { loadFont } from "@remotion/google-fonts/Inter";

// フォント
const { fontFamily } = loadFont();
export const font = fontFamily;

// カラーパレット
export const C = {
  black: "#0a0a0a",
  white: "#ffffff",
  accent: "#8b5cf6",
  accent2: "#06b6d4",
  gray: "#666666",
};

// シーン定義（フレーム数）
const FIRST_DURATION = 90; // 3秒
const NORMAL_DURATION = 60; // 2秒
const ENDING_DURATION = 90; // 3秒

export const SCENE = {
  slotReveal: { start: 0, duration: FIRST_DURATION },
  glass3d: { start: 90, duration: NORMAL_DURATION },
  brutalist: { start: 150, duration: NORMAL_DURATION },
  typewriter: { start: 210, duration: NORMAL_DURATION },
  confetti: { start: 270, duration: NORMAL_DURATION },
  glassmorphism: { start: 330, duration: NORMAL_DURATION },
  morphing: { start: 390, duration: NORMAL_DURATION },
  neon: { start: 450, duration: NORMAL_DURATION },
  liquidMorph: { start: 510, duration: NORMAL_DURATION },
  barChart: { start: 570, duration: NORMAL_DURATION },
  logoStroke: { start: 630, duration: NORMAL_DURATION },
  aurora: { start: 690, duration: NORMAL_DURATION },
  ending: { start: 750, duration: ENDING_DURATION },
};

export const TOTAL_DURATION = SCENE.ending.start + SCENE.ending.duration;

// ユーティリティ
export const lerp = (
  frame: number,
  range: [number, number],
  output: [number, number]
): number => {
  const [inMin, inMax] = range;
  const [outMin, outMax] = output;
  const t = Math.max(0, Math.min(1, (frame - inMin) / (inMax - inMin)));
  return outMin + (outMax - outMin) * t;
};
