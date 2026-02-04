/**
 * タイトルシーン - ACLIロゴのスクランブル登場 + ネオングロー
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

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const text = "ACLI";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  // スクランブルテキスト（0.5秒以内に完了）
  const getDisplayChar = (index: number, targetChar: string) => {
    const charStartFrame = 2 + index * 3;  // 2フレーム目から開始、3フレーム間隔
    const progress = lerp(frame, [charStartFrame, charStartFrame + 10], [0, 1]);  // 10フレームで確定
    
    if (progress >= 1) return targetChar;
    if (frame < charStartFrame) return "";
    
    const randomIndex = Math.floor(random(`scramble-${frame}-${index}`) * chars.length);
    return chars[randomIndex];
  };
  // 最後の文字「I」が確定: 2 + 3*3 + 10 = 21フレーム ≈ 0.7秒

  // エントリーアニメーション
  const logoScale = spring({
    frame,  // 即座に開始
    fps,
    config: { damping: 10, stiffness: 150 },  // よりキビキビと
  });

  // グロー効果（脈動）
  const glowIntensity = frame > 50 
    ? 0.8 + random(`glow-${Math.floor(frame / 3)}`) * 0.2 
    : lerp(frame, [40, 60], [0, 1]);
  const glowSize = 40 + Math.sin(frame * 0.1) * 20;

  // サブタイトル
  const subtitleOpacity = lerp(frame, [60, 80], [0, 1]);
  const subtitleY = lerp(frame, [60, 90], [30, 0], EASE.out);

  // タグライン
  const taglineOpacity = lerp(frame, [85, 105], [0, 1]);

  // パーティクル背景
  const particles = React.useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: `particle-${i}`,
      x: random(`px-${i}`) * 100,
      y: random(`py-${i}`) * 100,
      size: random(`ps-${i}`) * 4 + 2,
      speed: random(`psp-${i}`) * 0.5 + 0.2,
      opacity: random(`po-${i}`) * 0.4 + 0.1,
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 30% 20%, #064e3b 0%, ${C.black} 60%)`,
      }}
    >
      {/* パーティクル */}
      {particles.map((p) => {
        const y = (p.y + frame * p.speed * 0.15) % 120 - 10;
        const floatX = Math.sin(frame * 0.02 + p.x * 0.01) * 10;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x + floatX}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              background: C.primary,
              borderRadius: "50%",
              opacity: p.opacity * logoScale,
            }}
          />
        );
      })}

      {/* 背景グロー */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "45%",
          width: 600,
          height: 200,
          background: C.primary,
          borderRadius: 100,
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          filter: `blur(${glowSize}px)`,
          opacity: 0.3 * glowIntensity,
        }}
      />

      {/* メインロゴ - スクランブル */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${logoScale})`,
            textAlign: "center",
          }}
        >
          {/* ACLI テキスト */}
          <div
            style={{
              fontFamily: FONTS.poppins,
              fontSize: 160,
              fontWeight: 900,
              letterSpacing: -4,
              display: "flex",
              justifyContent: "center",
            }}
          >
            {text.split("").map((char, i) => {
              const displayChar = getDisplayChar(i, char);
              const isResolved = displayChar === char;

              return (
                <span
                  key={`logo-${i}`}
                  style={{
                    color: isResolved ? C.white : C.primary,
                    textShadow: isResolved
                      ? `
                          0 0 10px ${C.primary},
                          0 0 20px ${C.primary},
                          0 0 ${glowSize}px ${C.primary},
                          0 0 ${glowSize * 1.5}px ${C.primary}80
                        `
                      : `0 0 20px ${C.primary}`,
                    transition: "color 0.1s",
                  }}
                >
                  {displayChar || "\u00A0"}
                </span>
              );
            })}
          </div>

          {/* サブタイトル: AGENT CLI */}
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 32,
              color: C.primary,
              letterSpacing: 12,
              marginTop: -10,
              opacity: subtitleOpacity,
              transform: `translateY(${subtitleY}px)`,
              textShadow: `0 0 20px ${C.primary}`,
            }}
          >
            AGENT CLI
          </div>

          {/* タグライン */}
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 20,
              color: C.gray[400],
              marginTop: 30,
              opacity: taglineOpacity,
              letterSpacing: 2,
            }}
          >
            Lightweight CLI Protocol for AI Agents
          </div>
        </div>
      </AbsoluteFill>

      {/* 装飾ライン（左下） */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 60,
          display: "flex",
          gap: 8,
          opacity: lerp(frame, [90, 110], [0, 0.6]),
        }}
      >
        {[C.primary, C.secondary, C.accent].map((color, i) => (
          <div
            key={`line-${color}`}
            style={{
              width: lerp(frame, [90 + i * 5, 110 + i * 5], [0, 60 - i * 15], EASE.out),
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
