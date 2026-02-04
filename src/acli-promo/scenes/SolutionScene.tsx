/**
 * 解決策シーン - ACLI: One Tool, All Commands
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // フラッシュトランジション（最初の数フレーム）
  const flashOpacity = interpolate(frame, [0, 5, 15], [1, 1, 0], {
    extrapolateRight: "clamp",
  });

  // タイトル登場
  const titleProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // 数字アニメーション
  const numberProgress = lerp(frame, [40, 80], [0, 1], EASE.out);
  const toolCountFrom = Math.floor(interpolate(numberProgress, [0, 1], [100, 1]));
  
  // シンプルなスキーマ表示
  const schemaOpacity = lerp(frame, [80, 100], [0, 1]);
  const schemaScale = spring({
    frame: frame - 80,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // 成功メッセージ
  const successOpacity = lerp(frame, [140, 160], [0, 1]);

  // コンテキストゲージ（回復）
  const contextValue = lerp(frame, [100, 160], [15, 95], EASE.out);
  const gaugeColor = contextValue > 80 ? C.success : contextValue > 50 ? C.warning : C.error;

  // 背景パーティクル（上昇）
  const particles = React.useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      x: (i * 137.5) % 100,
      y: 100 + (i * 89.3) % 50,
      size: 3 + (i % 3) * 2,
      speed: 0.8 + (i % 4) * 0.3,
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 70% 80%, #064e3b 0%, ${C.black} 60%)`,
      }}
    >
      {/* フラッシュ */}
      <AbsoluteFill
        style={{
          background: C.primary,
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />

      {/* 上昇パーティクル */}
      {particles.map((p, i) => {
        const y = p.y - (frame * p.speed * 0.5) % 150;
        return (
          <div
            key={`particle-${i}`}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              background: C.primary,
              borderRadius: "50%",
              opacity: lerp(frame, [20, 40], [0, 0.3]) * (y > 0 && y < 100 ? 1 : 0),
            }}
          />
        );
      })}

      {/* メインコンテンツ */}
      <AbsoluteFill style={{ padding: 60 }}>
        {/* タイトル */}
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 48,
            fontWeight: 700,
            color: C.primary,
            marginBottom: 10,
            transform: `scale(${titleProgress})`,
            transformOrigin: "left center",
            textShadow: `0 0 40px ${C.primary}40`,
          }}
        >
          ACLI Solution
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 24,
            color: C.white,
            opacity: titleProgress,
          }}
        >
          One Tool, All Commands
        </div>

        {/* 中央の数字変化 */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "45%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          {/* 100 → 1 のアニメーション */}
          <div
            style={{
              fontFamily: FONTS.poppins,
              fontSize: 200,
              fontWeight: 900,
              color: toolCountFrom === 1 ? C.primary : C.white,
              textShadow: toolCountFrom === 1 
                ? `0 0 60px ${C.primary}, 0 0 120px ${C.primary}40` 
                : "none",
              transition: "color 0.5s, text-shadow 0.5s",
            }}
          >
            {toolCountFrom}
          </div>
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 24,
              color: C.gray[400],
              letterSpacing: 4,
            }}
          >
            {toolCountFrom === 1 ? "TOOL DEFINITION" : "TOOL DEFINITIONS"}
          </div>
        </div>

        {/* 右側: シンプルなスキーマ */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: "50%",
            transform: `translateY(-50%) scale(${schemaScale})`,
            opacity: schemaOpacity,
          }}
        >
          <div
            style={{
              background: C.terminal.bg,
              borderRadius: 12,
              border: `1px solid ${C.primary}40`,
              padding: 24,
              width: 400,
              boxShadow: `0 0 40px ${C.primary}20`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.gray[500], marginBottom: 12 }}>
              // ACLI: 1 tool = minimal context
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, lineHeight: 1.8 }}>
              <div style={{ color: C.gray[400] }}>{"{"}</div>
              <div style={{ paddingLeft: 16 }}>
                <span style={{ color: C.gray[400] }}>"name": </span>
                <span style={{ color: C.primary }}>"math"</span>
                <span style={{ color: C.gray[400] }}>,</span>
              </div>
              <div style={{ paddingLeft: 16 }}>
                <span style={{ color: C.gray[400] }}>"arguments": {"{"} "command": </span>
                <span style={{ color: C.accent }}>"string"</span>
                <span style={{ color: C.gray[400] }}>{" }"}</span>
              </div>
              <div style={{ color: C.gray[400] }}>{"}"}</div>
            </div>

            <div style={{ marginTop: 20, borderTop: `1px solid ${C.gray[800]}`, paddingTop: 16 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.success }}>
                // Agents discover via &apos;help&apos;
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 14, marginTop: 8 }}>
                <span style={{ color: C.white }}>math </span>
                <span style={{ color: C.primary }}>help</span>
                <span style={{ color: C.gray[500] }}> → add, multiply, divide...</span>
              </div>
            </div>
          </div>
        </div>

        {/* 左下: コンテキストウィンドウ回復 */}
        <div
          style={{
            position: "absolute",
            left: 60,
            bottom: 100,
            width: 350,
          }}
        >
          {/* 成功バナー */}
          <div
            style={{
              background: `${C.success}22`,
              border: `1px solid ${C.success}`,
              borderRadius: 12,
              padding: "16px 20px",
              marginBottom: 20,
              opacity: successOpacity,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 28 }}>✨</div>
              <div>
                <div style={{ fontFamily: FONTS.poppins, fontSize: 16, fontWeight: 600, color: C.success }}>
                  Context Optimized
                </div>
                <div style={{ fontFamily: FONTS.inter, fontSize: 13, color: C.gray[400], marginTop: 4 }}>
                  Dynamic discovery via help & schema
                </div>
              </div>
            </div>
          </div>

          {/* ゲージ（回復） */}
          <div
            style={{
              background: C.gray[900],
              borderRadius: 12,
              padding: 20,
              border: `1px solid ${C.success}40`,
              opacity: lerp(frame, [100, 120], [0, 1]),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontFamily: FONTS.inter, fontSize: 14, color: C.gray[500] }}>
                Context Available
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: gaugeColor }}>
                {Math.round(contextValue)}%
              </span>
            </div>
            <div style={{ height: 12, background: C.gray[800], borderRadius: 6, overflow: "hidden" }}>
              <div
                style={{
                  width: `${contextValue}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.primary}, ${C.success})`,
                  borderRadius: 6,
                }}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
