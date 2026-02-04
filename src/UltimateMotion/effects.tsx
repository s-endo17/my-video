/**
 * UltimateMotion - 共通エフェクト
 * 
 * プロ品質のビジュアルエフェクト集：
 * - FilmGrain: フィルムグレイン/ノイズ
 * - Vignette: ビネット効果
 * - ChromaticAberration: 色収差
 * - ParallaxLayer: パララックスレイヤー
 * - FloatingElement: 浮遊アニメーション
 * - GridOverlay: 装飾グリッド
 * - ScanLines: スキャンライン
 * - LightLeak: 光漏れ
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  random,
} from "remotion";

// ===================
// フィルムグレイン/ノイズ
// ===================
export const FilmGrain: React.FC<{
  intensity?: number;
  speed?: number;
}> = ({ intensity = 0.15, speed = 1 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  // フレームごとにノイズパターンを変える
  const seed = Math.floor(frame * speed);
  
  // Canvas的なノイズをCSSで擬似的に表現
  const noiseSize = 100;
  const noisePattern = Array.from({ length: 20 }).map((_, i) => {
    const x = random(`grain-x-${seed}-${i}`) * 100;
    const y = random(`grain-y-${seed}-${i}`) * 100;
    const size = random(`grain-s-${seed}-${i}`) * 2 + 1;
    const opacity = random(`grain-o-${seed}-${i}`) * intensity;
    return `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,${opacity}) 0%, transparent ${size}%)`;
  }).join(", ");
  
  return (
    <AbsoluteFill
      style={{
        background: noisePattern,
        mixBlendMode: "overlay",
        pointerEvents: "none",
        opacity: 0.8,
      }}
    />
  );
};

// ===================
// ビネット効果
// ===================
export const Vignette: React.FC<{
  intensity?: number;
  color?: string;
}> = ({ intensity = 0.5, color = "#000000" }) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(
          ellipse at center,
          transparent 30%,
          ${color}${Math.round(intensity * 255).toString(16).padStart(2, '0')} 100%
        )`,
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// 色収差（動的）
// ===================
export const ChromaticAberration: React.FC<{
  children: React.ReactNode;
  amount?: number;
  animate?: boolean;
}> = ({ children, amount = 3, animate = true }) => {
  const frame = useCurrentFrame();
  
  const dynamicAmount = animate
    ? amount * (1 + Math.sin(frame * 0.05) * 0.3)
    : amount;
  
  return (
    <AbsoluteFill>
      {children}
      {/* 赤チャンネル */}
      <AbsoluteFill
        style={{
          transform: `translateX(${-dynamicAmount}px)`,
          opacity: 0.5,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "rgba(255, 0, 0, 0.1)",
          }}
        />
      </AbsoluteFill>
      {/* シアンチャンネル */}
      <AbsoluteFill
        style={{
          transform: `translateX(${dynamicAmount}px)`,
          opacity: 0.5,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "rgba(0, 255, 255, 0.1)",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// パララックスレイヤー
// ===================
export const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
}> = ({ children, speed = 0.5, direction = "up" }) => {
  const frame = useCurrentFrame();
  
  const offset = frame * speed;
  
  const transform = {
    up: `translateY(${-offset}px)`,
    down: `translateY(${offset}px)`,
    left: `translateX(${-offset}px)`,
    right: `translateX(${offset}px)`,
  }[direction];
  
  return (
    <div style={{ transform }}>
      {children}
    </div>
  );
};

// ===================
// 浮遊アニメーション
// ===================
export const FloatingElement: React.FC<{
  children: React.ReactNode;
  amplitude?: number;
  frequency?: number;
  phase?: number;
  rotationAmount?: number;
}> = ({ 
  children, 
  amplitude = 10, 
  frequency = 0.03, 
  phase = 0,
  rotationAmount = 0 
}) => {
  const frame = useCurrentFrame();
  
  const y = Math.sin(frame * frequency + phase) * amplitude;
  const x = Math.cos(frame * frequency * 0.7 + phase) * (amplitude * 0.3);
  const rotation = Math.sin(frame * frequency * 0.5 + phase) * rotationAmount;
  
  return (
    <div
      style={{
        transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`,
      }}
    >
      {children}
    </div>
  );
};

// ===================
// 装飾グリッド（アニメーション付き）
// ===================
export const GridOverlay: React.FC<{
  opacity?: number;
  color?: string;
  animate?: boolean;
  columns?: number;
  rows?: number;
}> = ({ 
  opacity = 0.08, 
  color = "#ffffff",
  animate = false,
  columns = 4,
  rows = 3,
}) => {
  const frame = useCurrentFrame();
  
  const animatedOpacity = animate
    ? opacity * (0.5 + Math.sin(frame * 0.02) * 0.5)
    : opacity;
  
  return (
    <AbsoluteFill style={{ opacity: animatedOpacity, pointerEvents: "none" }}>
      {/* 縦線 */}
      {Array.from({ length: columns + 1 }).map((_, i) => (
        <div
          key={`grid-v-${i}`}
          style={{
            position: "absolute",
            left: `${(i / columns) * 100}%`,
            top: 0,
            width: 1,
            height: "100%",
            background: color,
          }}
        />
      ))}
      {/* 横線 */}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <div
          key={`grid-h-${i}`}
          style={{
            position: "absolute",
            left: 0,
            top: `${(i / rows) * 100}%`,
            width: "100%",
            height: 1,
            background: color,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// ===================
// スキャンライン
// ===================
export const ScanLines: React.FC<{
  opacity?: number;
  lineHeight?: number;
}> = ({ opacity = 0.1, lineHeight = 2 }) => {
  return (
    <AbsoluteFill
      style={{
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent ${lineHeight}px,
          rgba(0, 0, 0, ${opacity}) ${lineHeight}px,
          rgba(0, 0, 0, ${opacity}) ${lineHeight * 2}px
        )`,
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// 光漏れエフェクト
// ===================
export const LightLeakEffect: React.FC<{
  color?: string;
  position?: "left" | "right" | "top" | "bottom" | "center";
  intensity?: number;
  animate?: boolean;
}> = ({ 
  color = "#ff6b00", 
  position = "right", 
  intensity = 0.3,
  animate = true 
}) => {
  const frame = useCurrentFrame();
  
  const animatedIntensity = animate
    ? intensity * (0.7 + Math.sin(frame * 0.04) * 0.3)
    : intensity;
  
  const positions = {
    left: "0% 50%",
    right: "100% 50%",
    top: "50% 0%",
    bottom: "50% 100%",
    center: "50% 50%",
  };
  
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(
          ellipse at ${positions[position]},
          ${color}${Math.round(animatedIntensity * 255).toString(16).padStart(2, '0')} 0%,
          transparent 60%
        )`,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// グローエフェクト
// ===================
export const Glow: React.FC<{
  color?: string;
  size?: number;
  x?: string;
  y?: string;
  animate?: boolean;
}> = ({ 
  color = "#6366f1", 
  size = 300, 
  x = "50%", 
  y = "50%",
  animate = true 
}) => {
  const frame = useCurrentFrame();
  
  const animatedSize = animate
    ? size * (0.9 + Math.sin(frame * 0.03) * 0.1)
    : size;
  
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: animatedSize,
        height: animatedSize,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
        transform: "translate(-50%, -50%)",
        filter: "blur(40px)",
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// 被写界深度（ブラー）
// ===================
export const DepthOfField: React.FC<{
  children: React.ReactNode;
  blur?: number;
  focusPoint?: number; // 0-1, 0.5 = center
}> = ({ children, blur = 2, focusPoint = 0.5 }) => {
  const frame = useCurrentFrame();
  
  return (
    <div
      style={{
        filter: `blur(${blur}px)`,
        opacity: 0.95,
      }}
    >
      {children}
    </div>
  );
};

// ===================
// パーティクル背景
// ===================
export const ParticleBackground: React.FC<{
  count?: number;
  color?: string;
  speed?: number;
  size?: number;
}> = ({ count = 50, color = "#ffffff", speed = 0.5, size = 3 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  const particles = React.useMemo(() => 
    Array.from({ length: count }).map((_, i) => ({
      id: `particle-${i}`,
      x: random(`px-${i}`) * 100,
      y: random(`py-${i}`) * 100,
      size: size * (0.5 + random(`ps-${i}`) * 1),
      speed: speed * (0.5 + random(`psp-${i}`) * 1),
      phase: random(`pph-${i}`) * Math.PI * 2,
    }))
  , [count, size, speed]);
  
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((p) => {
        const y = (p.y + frame * p.speed * 0.1) % 100;
        const wobbleX = Math.sin(frame * 0.02 + p.phase) * 10;
        const opacity = 0.3 + Math.sin(frame * 0.03 + p.phase) * 0.2;
        
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `calc(${p.x}% + ${wobbleX}px)`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: color,
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ===================
// グリッチフラッシュ
// ===================
export const GlitchFlash: React.FC<{
  triggerFrame: number;
  duration?: number;
  intensity?: number;
}> = ({ triggerFrame, duration = 10, intensity = 1 }) => {
  const frame = useCurrentFrame();
  
  const localFrame = frame - triggerFrame;
  if (localFrame < 0 || localFrame > duration) return null;
  
  const progress = localFrame / duration;
  const opacity = (1 - progress) * intensity;
  const offsetX = (random(`glitch-${localFrame}`) - 0.5) * 20 * (1 - progress);
  
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(
          ${random(`glitch-angle-${localFrame}`) * 360}deg,
          rgba(255, 0, 0, ${opacity * 0.3}),
          rgba(0, 255, 255, ${opacity * 0.3})
        )`,
        transform: `translateX(${offsetX}px)`,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};
