/**
 * UltimateMotion - トランジション集
 * 
 * クリエイティブなシーン転換エフェクト：
 * - CrossFade: クロスフェード
 * - WipeTransition: ワイプ
 * - CircleRevealTransition: 円形リビール
 * - SliceTransition: スライス
 * - ZoomTransition: ズーム
 * - GlitchTransition: グリッチ
 * - FlashTransition: フラッシュ
 * - MorphTransition: モーフィング
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  random,
} from "remotion";
import { EASE, COLORS, lerp } from "./utils";

// ===================
// クロスフェード
// ===================
export const CrossFade: React.FC<{
  progress: number; // 0-1
  color?: string;
}> = ({ progress, color = COLORS.black }) => {
  const opacity = progress < 0.5
    ? interpolate(progress, [0, 0.5], [0, 1])
    : interpolate(progress, [0.5, 1], [1, 0]);
  
  return (
    <AbsoluteFill
      style={{
        background: color,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// ワイプトランジション
// ===================
export const WipeTransition: React.FC<{
  progress: number;
  direction?: "left" | "right" | "up" | "down" | "diagonal";
  color?: string;
}> = ({ progress, direction = "right", color = COLORS.black }) => {
  const clipPaths = {
    left: `inset(0 ${100 - progress * 100}% 0 0)`,
    right: `inset(0 0 0 ${100 - progress * 100}%)`,
    up: `inset(${100 - progress * 100}% 0 0 0)`,
    down: `inset(0 0 ${100 - progress * 100}% 0)`,
    diagonal: `polygon(
      0 0,
      ${progress * 150}% 0,
      ${progress * 150 - 30}% 100%,
      0 100%
    )`,
  };
  
  return (
    <AbsoluteFill
      style={{
        background: color,
        clipPath: clipPaths[direction],
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// 円形リビールトランジション
// ===================
export const CircleRevealTransition: React.FC<{
  progress: number;
  centerX?: string;
  centerY?: string;
  color?: string;
  invert?: boolean;
}> = ({ 
  progress, 
  centerX = "50%", 
  centerY = "50%", 
  color = COLORS.black,
  invert = false 
}) => {
  // 画面の対角線の長さ（%）
  const maxRadius = 150;
  const radius = invert
    ? maxRadius * (1 - progress)
    : maxRadius * progress;
  
  return (
    <AbsoluteFill
      style={{
        background: color,
        clipPath: invert
          ? `circle(${radius}% at ${centerX} ${centerY})`
          : `polygon(0 0, 100% 0, 100% 100%, 0 100%)`,
        WebkitMaskImage: invert
          ? "none"
          : `radial-gradient(circle at ${centerX} ${centerY}, transparent ${radius}%, black ${radius}%)`,
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// スライストランジション
// ===================
export const SliceTransition: React.FC<{
  progress: number;
  sliceCount?: number;
  color?: string;
  direction?: "horizontal" | "vertical";
}> = ({ progress, sliceCount = 5, color = COLORS.black, direction = "horizontal" }) => {
  const slices = Array.from({ length: sliceCount }).map((_, i) => {
    const isEven = i % 2 === 0;
    const sliceProgress = interpolate(
      progress,
      [i / sliceCount, (i + 1) / sliceCount],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    
    if (direction === "horizontal") {
      return {
        top: `${(i / sliceCount) * 100}%`,
        height: `${100 / sliceCount}%`,
        width: "100%",
        left: 0,
        transform: `translateX(${isEven ? sliceProgress * 100 : -sliceProgress * 100}%)`,
      };
    } else {
      return {
        left: `${(i / sliceCount) * 100}%`,
        width: `${100 / sliceCount}%`,
        height: "100%",
        top: 0,
        transform: `translateY(${isEven ? sliceProgress * 100 : -sliceProgress * 100}%)`,
      };
    }
  });
  
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {slices.map((style, i) => (
        <div
          key={`slice-trans-${i}`}
          style={{
            position: "absolute",
            background: color,
            ...style,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// ===================
// ズームトランジション
// ===================
export const ZoomTransition: React.FC<{
  progress: number;
  direction?: "in" | "out";
  color?: string;
}> = ({ progress, direction = "in", color = COLORS.black }) => {
  const scale = direction === "in"
    ? interpolate(progress, [0, 0.5, 1], [0, 10, 10])
    : interpolate(progress, [0, 0.5, 1], [10, 10, 0]);
  
  const opacity = progress < 0.5
    ? interpolate(progress, [0, 0.3], [0, 1], { extrapolateRight: "clamp" })
    : interpolate(progress, [0.7, 1], [1, 0], { extrapolateLeft: "clamp" });
  
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: "50%",
          background: color,
          transform: `scale(${scale})`,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// グリッチトランジション
// ===================
export const GlitchTransition: React.FC<{
  progress: number;
  intensity?: number;
}> = ({ progress, intensity = 1 }) => {
  const frame = Math.floor(progress * 100);
  
  // グリッチの強度は中央で最大
  const glitchIntensity = Math.sin(progress * Math.PI) * intensity;
  
  if (glitchIntensity < 0.1) return null;
  
  const slices = Array.from({ length: 8 }).map((_, i) => {
    const offsetX = (random(`glitch-x-${frame}-${i}`) - 0.5) * 50 * glitchIntensity;
    const top = (i / 8) * 100;
    const height = 100 / 8;
    
    return (
      <div
        key={`glitch-slice-${i}`}
        style={{
          position: "absolute",
          left: 0,
          top: `${top}%`,
          width: "100%",
          height: `${height}%`,
          background: i % 2 === 0 ? "rgba(255,0,0,0.3)" : "rgba(0,255,255,0.3)",
          transform: `translateX(${offsetX}px)`,
          mixBlendMode: "screen",
        }}
      />
    );
  });
  
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {slices}
      {/* スキャンライン */}
      <AbsoluteFill
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, ${0.3 * glitchIntensity}) 2px,
            rgba(0, 0, 0, ${0.3 * glitchIntensity}) 4px
          )`,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// フラッシュトランジション
// ===================
export const FlashTransition: React.FC<{
  progress: number;
  color?: string;
  flashPoint?: number; // 0-1, フラッシュのピーク位置
}> = ({ progress, color = COLORS.white, flashPoint = 0.5 }) => {
  let opacity: number;
  
  if (progress < flashPoint) {
    opacity = interpolate(progress, [0, flashPoint], [0, 1], {
      easing: EASE.in,
    });
  } else {
    opacity = interpolate(progress, [flashPoint, 1], [1, 0], {
      easing: EASE.out,
    });
  }
  
  return (
    <AbsoluteFill
      style={{
        background: color,
        opacity: Math.pow(opacity, 0.5), // より強いフラッシュ
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// ブロックトランジション
// ===================
export const BlockTransition: React.FC<{
  progress: number;
  gridSize?: number;
  color?: string;
}> = ({ progress, gridSize = 8, color = COLORS.black }) => {
  const blocks = [];
  
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const blockIndex = y * gridSize + x;
      const totalBlocks = gridSize * gridSize;
      
      // 対角線状に出現
      const delay = (x + y) / (gridSize * 2);
      const blockProgress = interpolate(
        progress,
        [delay, delay + 0.3],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
      
      blocks.push(
        <div
          key={`block-${x}-${y}`}
          style={{
            position: "absolute",
            left: `${(x / gridSize) * 100}%`,
            top: `${(y / gridSize) * 100}%`,
            width: `${100 / gridSize}%`,
            height: `${100 / gridSize}%`,
            background: color,
            transform: `scale(${blockProgress})`,
          }}
        />
      );
    }
  }
  
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {blocks}
    </AbsoluteFill>
  );
};

// ===================
// モーフィングトランジション（形状変化）
// ===================
export const MorphTransition: React.FC<{
  progress: number;
  color?: string;
}> = ({ progress, color = COLORS.black }) => {
  // 形状を徐々に変化させる
  const points = 8;
  const polygonPoints = Array.from({ length: points }).map((_, i) => {
    const angle = (i / points) * Math.PI * 2;
    const baseRadius = 50;
    
    // 進捗に応じて形状を変化
    const radiusVariation = Math.sin(progress * Math.PI * 2 + angle * 3) * 20 * Math.sin(progress * Math.PI);
    const radius = baseRadius + radiusVariation;
    
    const x = 50 + Math.cos(angle) * radius * (0.5 + progress * 0.5);
    const y = 50 + Math.sin(angle) * radius * (0.5 + progress * 0.5);
    
    return `${x}% ${y}%`;
  }).join(", ");
  
  const opacity = Math.sin(progress * Math.PI);
  
  return (
    <AbsoluteFill
      style={{
        background: color,
        clipPath: `polygon(${polygonPoints})`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// ラインスウィープトランジション
// ===================
export const LineSweepTransition: React.FC<{
  progress: number;
  lineCount?: number;
  color?: string;
  angle?: number;
}> = ({ progress, lineCount = 20, color = COLORS.accent.primary, angle = 15 }) => {
  const lines = Array.from({ length: lineCount }).map((_, i) => {
    const lineProgress = interpolate(
      progress,
      [i / lineCount, (i + 1) / lineCount + 0.2],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    
    return (
      <div
        key={`line-sweep-${i}`}
        style={{
          position: "absolute",
          left: `${(i / lineCount) * 120 - 10}%`,
          top: "-10%",
          width: 3,
          height: "120%",
          background: color,
          transform: `rotate(${angle}deg) scaleY(${lineProgress})`,
          transformOrigin: "top",
          opacity: 1 - progress * 0.5,
        }}
      />
    );
  });
  
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {lines}
    </AbsoluteFill>
  );
};

// ===================
// シャッタートランジション
// ===================
export const ShutterTransition: React.FC<{
  progress: number;
  bladeCount?: number;
  color?: string;
}> = ({ progress, bladeCount = 6, color = COLORS.black }) => {
  const blades = Array.from({ length: bladeCount }).map((_, i) => {
    const rotation = (i / bladeCount) * 360;
    const bladeProgress = interpolate(progress, [0, 0.5], [0, 1], {
      extrapolateRight: "clamp",
      easing: EASE.out,
    });
    
    return (
      <div
        key={`shutter-${i}`}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "200%",
          height: "200%",
          background: color,
          transform: `translate(-50%, -50%) rotate(${rotation}deg) scaleX(${bladeProgress})`,
          transformOrigin: "center",
        }}
      />
    );
  });
  
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {blades}
    </AbsoluteFill>
  );
};

// ===================
// トランジションプログレス計算ヘルパー
// ===================
export const useTransitionProgress = (
  frame: number,
  startFrame: number,
  duration: number
) => {
  return interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
