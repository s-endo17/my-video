/**
 * インストールシーン - npm install + GitHub
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

export const InstallScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // タイトル
  const titleOpacity = lerp(frame, [0, 20], [0, 1]);
  const titleY = lerp(frame, [0, 30], [30, 0], EASE.out);

  // ターミナル
  const terminalScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // タイピングアニメーション - より自然な速度変化
  const command = "npm install @lifeprompt/acli zod";
  const typingDuration = command.length * 2.5; // 少しゆっくりに
  const typedChars = Math.min(
    command.length,
    Math.floor(lerp(frame, [30, 30 + typingDuration], [0, command.length]))
  );
  const displayCommand = command.slice(0, typedChars);
  const typingComplete = typedChars >= command.length;

  // カーソル - より自然な点滅
  const cursorVisible = !typingComplete && Math.floor(frame / 12) % 2 === 0;

  // 成功メッセージ
  const successOpacity = lerp(frame, [80, 95], [0, 1]);
  const successScale = spring({
    frame: frame - 80,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  // 波紋効果
  const ripples = typingComplete
    ? Array.from({ length: 3 }).map((_, i) => {
        const rippleStart = 85 + i * 10;
        const rippleProgress = lerp(frame, [rippleStart, rippleStart + 30], [0, 1], EASE.out);
        return {
          size: rippleProgress * 400,
          opacity: (1 - rippleProgress) * 0.5,
        };
      })
    : [];

  // GitHub リンク
  const githubOpacity = lerp(frame, [95, 110], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 背景パターン */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${C.primary}10 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
          opacity: 0.5,
        }}
      />

      {/* 波紋エフェクト（成功時） */}
      {ripples.map((ripple, i) => (
        <div
          key={`ripple-${i}`}
          style={{
            position: "absolute",
            left: "50%",
            top: "45%",
            width: ripple.size,
            height: ripple.size,
            border: `2px solid ${C.primary}`,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            opacity: ripple.opacity,
          }}
        />
      ))}

      {/* メインコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: 800,
        }}
      >
        {/* タイトル */}
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 48,
            fontWeight: 700,
            color: C.white,
            marginBottom: 15,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          Get Started
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 18,
            color: C.gray[400],
            marginBottom: 40,
            opacity: titleOpacity,
          }}
        >
          One command to build AI-powered CLIs
        </div>

        {/* ターミナルウィンドウ */}
        <div
          style={{
            transform: `scale(${terminalScale})`,
            margin: "0 auto",
            maxWidth: 650,
          }}
        >
          <div
            style={{
              background: C.terminal.bg,
              borderRadius: 12,
              border: `1px solid ${C.terminal.border}`,
              overflow: "hidden",
              boxShadow: `
                0 25px 50px -12px rgba(0, 0, 0, 0.5),
                ${typingComplete ? `0 0 30px ${C.primary}30` : "none"}
              `,
              transition: "box-shadow 0.3s",
            }}
          >
            {/* ヘッダー */}
            <div
              style={{
                background: C.terminal.border,
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", gap: 7 }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
              </div>
              <span style={{ fontFamily: FONTS.inter, fontSize: 13, color: C.gray[400], marginLeft: 10 }}>
                Terminal
              </span>
            </div>

            {/* コマンドライン */}
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.primary }}>$</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.white, marginLeft: 12 }}>
                  {displayCommand}
                </span>
                {/* カーソル */}
                {!typingComplete && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 12,
                      height: 24,
                      background: C.primary,
                      marginLeft: 2,
                      opacity: cursorVisible ? 1 : 0,
                    }}
                  />
                )}
              </div>

              {/* 成功メッセージ */}
              {typingComplete && (
                <div
                  style={{
                    marginTop: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: successOpacity,
                    transform: `scale(${successScale})`,
                  }}
                >
                  <span style={{ color: C.success, fontSize: 20 }}>✓</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: C.success }}>
                    Ready to build AI-powered CLIs!
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* GitHub リンク */}
        <div
          style={{
            marginTop: 40,
            opacity: githubOpacity,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill={C.gray[400]}>
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: C.gray[400] }}>
            github.com/lifeprompt-team/acli
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
