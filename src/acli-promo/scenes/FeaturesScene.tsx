/**
 * 機能紹介シーン - 4つの主要機能をカードで表示
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { C, FONTS, lerp } from "../constants";

const FEATURES = [
  {
    icon: "🎯",
    title: "Single Tool per Domain",
    description: "One MCP tool handles all related commands. Minimal context footprint.",
    color: C.primary,
  },
  {
    icon: "🔍",
    title: "Dynamic Discovery",
    description: "Agents learn via help & schema commands. No upfront schema needed.",
    color: C.secondary,
  },
  {
    icon: "🔒",
    title: "Shell-less Security",
    description: "No shell execution, zero injection risk. All input sanitized.",
    color: C.error,
  },
  {
    icon: "📝",
    title: "Type-safe with Zod",
    description: "Full TypeScript inference. Validation built-in.",
    color: C.accent,
  },
];

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const y = interpolate(scale, [0, 1], [50, 0]);

  // ホバー風のアニメーション
  const hoverPhase = frame > delay + 30;
  const hoverY = hoverPhase ? Math.sin((frame - delay) * 0.08) * 3 : 0;
  const glowIntensity = hoverPhase ? 0.3 + Math.sin((frame - delay) * 0.1) * 0.1 : 0;

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${C.gray[900]} 0%, ${C.gray[950]} 100%)`,
        border: `1px solid ${color}40`,
        borderRadius: 20,
        padding: 28,
        width: 280,
        transform: `scale(${scale}) translateY(${y + hoverY}px)`,
        boxShadow: `
          0 4px 30px rgba(0, 0, 0, 0.3),
          0 0 40px ${color}${Math.round(glowIntensity * 255).toString(16).padStart(2, '0')}
        `,
        transition: "box-shadow 0.3s",
      }}
    >
      {/* アイコン */}
      <div
        style={{
          fontSize: 48,
          marginBottom: 16,
          filter: `drop-shadow(0 0 10px ${color}40)`,
        }}
      >
        {icon}
      </div>

      {/* タイトル */}
      <div
        style={{
          fontFamily: FONTS.poppins,
          fontSize: 20,
          fontWeight: 600,
          color: C.white,
          marginBottom: 10,
        }}
      >
        {title}
      </div>

      {/* 説明 */}
      <div
        style={{
          fontFamily: FONTS.inter,
          fontSize: 14,
          color: C.gray[400],
          lineHeight: 1.6,
        }}
      >
        {description}
      </div>

      {/* アクセントライン */}
      <div
        style={{
          marginTop: 20,
          height: 3,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          borderRadius: 2,
          width: lerp(frame, [delay + 20, delay + 40], [0, 100]) + "%",
        }}
      />
    </div>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // タイトル
  const titleScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 30%, ${C.secondary}15 0%, ${C.black} 60%)`,
      }}
    >
      {/* 背景グリッド */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(${C.gray[900]}20 1px, transparent 1px),
            linear-gradient(90deg, ${C.gray[900]}20 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.5,
        }}
      />

      {/* タイトル */}
      <div
        style={{
          position: "absolute",
          top: 50,
          left: "50%",
          transform: `translateX(-50%) scale(${titleScale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 36,
            fontWeight: 700,
            color: C.white,
          }}
        >
          Key Features
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 16,
            color: C.gray[500],
            marginTop: 8,
          }}
        >
          Built for AI agents, designed for developers
        </div>
      </div>

      {/* 機能カード - 2x2グリッド */}
      <div
        style={{
          position: "absolute",
          top: "55%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 24,
        }}
      >
        {FEATURES.map((feature, i) => (
          <FeatureCard
            key={feature.title}
            {...feature}
            delay={15 + i * 12}
          />
        ))}
      </div>

      {/* 下部の装飾ライン */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 8,
          opacity: lerp(frame, [80, 100], [0, 0.6]),
        }}
      >
        {[C.primary, C.secondary, C.error, C.accent].map((color) => (
          <div
            key={color}
            style={{
              width: 40,
              height: 4,
              background: color,
              borderRadius: 2,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
