/**
 * エンディングシーン - ロゴ + キャッチコピー + グロー効果
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  random,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

export const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ロゴ登場
  const logoScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 10, stiffness: 80 },
  });

  // グロー効果（脈動）
  const glowIntensity = 0.7 + Math.sin(frame * 0.08) * 0.3;
  const glowSize = 50 + Math.sin(frame * 0.1) * 20;

  // サブタイトル
  const subtitleOpacity = lerp(frame, [40, 60], [0, 1]);
  const subtitleY = lerp(frame, [40, 70], [20, 0], EASE.out);

  // キャッチコピー
  const taglineOpacity = lerp(frame, [65, 85], [0, 1]);

  // npm パッケージ
  const packageOpacity = lerp(frame, [85, 100], [0, 1]);

  // パーティクル（放射状に広がる）
  const particles = React.useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      angle: (i / 50) * Math.PI * 2,
      distance: random(`pdist-${i}`) * 150 + 100,
      size: random(`psize-${i}`) * 4 + 2,
      speed: random(`pspeed-${i}`) * 0.5 + 0.3,
      opacity: random(`popacity-${i}`) * 0.4 + 0.2,
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, #064e3b 0%, ${C.black} 70%)`,
      }}
    >
      {/* 放射状パーティクル */}
      {particles.map((p, i) => {
        const currentDistance = p.distance + frame * p.speed * 0.5;
        const x = Math.cos(p.angle + frame * 0.003) * currentDistance;
        const y = Math.sin(p.angle + frame * 0.003) * currentDistance;
        const fadeOut = currentDistance > 300 ? (400 - currentDistance) / 100 : 1;

        return (
          <div
            key={`end-particle-${i}`}
            style={{
              position: "absolute",
              left: "50%",
              top: "45%",
              width: p.size,
              height: p.size,
              background: C.primary,
              borderRadius: "50%",
              transform: `translate(${x}px, ${y}px)`,
              opacity: p.opacity * Math.max(0, fadeOut) * logoScale,
            }}
          />
        );
      })}

      {/* 背景グロー */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          width: 500,
          height: 200,
          background: C.primary,
          borderRadius: "50%",
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          filter: `blur(${glowSize}px)`,
          opacity: 0.35 * glowIntensity,
        }}
      />

      {/* セカンダリグロー */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "45%",
          width: 300,
          height: 150,
          background: C.secondary,
          borderRadius: "50%",
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          filter: `blur(${glowSize * 1.5}px)`,
          opacity: 0.2 * glowIntensity,
        }}
      />

      {/* メインコンテンツ */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* ACLIロゴ */}
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 140,
            fontWeight: 900,
            color: C.white,
            letterSpacing: -4,
            transform: `scale(${logoScale})`,
            textShadow: `
              0 0 20px ${C.primary},
              0 0 40px ${C.primary},
              0 0 ${glowSize}px ${C.primary},
              0 0 ${glowSize * 2}px ${C.primary}60
            `,
          }}
        >
          ACLI
        </div>

        {/* サブタイトル */}
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 28,
            color: C.primary,
            letterSpacing: 8,
            marginTop: -5,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            textShadow: `0 0 20px ${C.primary}80`,
          }}
        >
          AGENT CLI
        </div>

        {/* キャッチコピー */}
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 32,
            fontWeight: 600,
            color: C.white,
            marginTop: 50,
            opacity: taglineOpacity,
            textAlign: "center",
          }}
        >
          Build AI-Powered CLIs with Ease
        </div>

        {/* npm パッケージ名 */}
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            color: C.gray[400],
            marginTop: 30,
            opacity: packageOpacity,
            padding: "10px 24px",
            background: `${C.gray[900]}80`,
            borderRadius: 8,
            border: `1px solid ${C.gray[800]}`,
          }}
        >
          @lifeprompt/acli
        </div>
      </AbsoluteFill>

      {/* 装飾ライン（下部） */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 10,
          opacity: lerp(frame, [90, 110], [0, 0.8]),
        }}
      >
        {[C.primary, C.secondary, C.accent, C.primary].map((color, i) => (
          <div
            key={`endline-${i}`}
            style={{
              width: 50,
              height: 4,
              background: color,
              borderRadius: 2,
            }}
          />
        ))}
      </div>

      {/* コーナー装飾 */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 40,
          width: 50,
          height: 50,
          borderLeft: `3px solid ${C.primary}40`,
          borderTop: `3px solid ${C.primary}40`,
          opacity: logoScale,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 40,
          width: 50,
          height: 50,
          borderRight: `3px solid ${C.primary}40`,
          borderBottom: `3px solid ${C.primary}40`,
          opacity: logoScale,
        }}
      />
    </AbsoluteFill>
  );
};
