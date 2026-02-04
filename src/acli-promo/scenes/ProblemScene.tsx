/**
 * 問題提起シーン - 従来MCPのContext Window消費を可視化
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

// ツール定義の行（増えていく）
const TOOL_LINES = [
  '{ "name": "calendar_list", "inputSchema": {...} }',
  '{ "name": "calendar_create", "inputSchema": {...} }',
  '{ "name": "drive_list", "inputSchema": {...} }',
  '{ "name": "drive_upload", "inputSchema": {...} }',
  '{ "name": "gmail_send", "inputSchema": {...} }',
  '{ "name": "gmail_read", "inputSchema": {...} }',
  '{ "name": "sheets_read", "inputSchema": {...} }',
  '{ "name": "sheets_write", "inputSchema": {...} }',
  '{ "name": "docs_create", "inputSchema": {...} }',
  '// ... 91 more tools',
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // タイトル
  const titleOpacity = lerp(frame, [0, 20], [0, 1]);
  const titleScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  // コード行の表示 - より有機的なタイミング
  const visibleLines = Math.min(
    TOOL_LINES.length,
    Math.floor(lerp(frame, [20, 100], [0, TOOL_LINES.length]))
  );

  // コンテキストゲージ（減っていく）
  const contextRemaining = lerp(frame, [20, 120], [100, 15], EASE.out);
  const gaugeColor = contextRemaining > 50 
    ? C.success 
    : contextRemaining > 25 
      ? C.warning 
      : C.error;

  // グリッチ効果 - 控えめに
  const shouldGlitch = contextRemaining < 25 && random(`glitch-${frame}`) < 0.08;
  const glitchOffset = shouldGlitch ? (random(`gx-${frame}`) - 0.5) * 15 : 0;

  // 警告メッセージ
  const warningOpacity = lerp(frame, [130, 150], [0, 1]);
  const warningShake = contextRemaining < 20 
    ? Math.sin(frame * 0.5) * 3 
    : 0;

  // カウンター（ツール数）
  const toolCount = Math.floor(lerp(frame, [20, 100], [0, 100]));

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* グリッチオーバーレイ - 控えめ */}
      {shouldGlitch && (
        <>
          <AbsoluteFill
            style={{
              background: "rgba(255, 0, 0, 0.15)",
              transform: `translateX(${glitchOffset}px)`,
              mixBlendMode: "screen",
            }}
          />
          <AbsoluteFill
            style={{
              background: "rgba(0, 255, 255, 0.15)",
              transform: `translateX(${-glitchOffset}px)`,
              mixBlendMode: "screen",
            }}
          />
        </>
      )}

      {/* 左側: コードエリア */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          width: "55%",
        }}
      >
        {/* タイトル */}
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 36,
            fontWeight: 700,
            color: C.white,
            marginBottom: 10,
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            transformOrigin: "left center",
          }}
        >
          Traditional MCP
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 16,
            color: C.gray[500],
            marginBottom: 30,
            opacity: titleOpacity,
          }}
        >
          Each tool requires full schema definition
        </div>

        {/* ターミナルウィンドウ */}
        <div
          style={{
            background: C.terminal.bg,
            borderRadius: 12,
            border: `1px solid ${C.terminal.border}`,
            overflow: "hidden",
            boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* ヘッダー */}
          <div
            style={{
              background: C.terminal.border,
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
            </div>
            <span style={{ fontFamily: FONTS.inter, fontSize: 12, color: C.gray[500], marginLeft: 8 }}>
              mcp-tools.json
            </span>
          </div>

          {/* コード */}
          <div style={{ padding: 16, fontFamily: FONTS.mono, fontSize: 13, lineHeight: 1.8 }}>
            <div style={{ color: C.gray[500] }}>{"// 100 tools = 100 schemas"}</div>
            <div style={{ color: C.gray[400] }}>{"{"}</div>
            <div style={{ color: C.gray[400], paddingLeft: 16 }}>{'"tools": ['}</div>
            
            {TOOL_LINES.slice(0, visibleLines).map((line, i) => (
              <div
                key={`line-${i}`}
                style={{
                  paddingLeft: 32,
                  color: line.includes("...") ? C.error : C.gray[400],
                  opacity: lerp(frame, [20 + i * 8, 30 + i * 8], [0, 1]),
                }}
              >
                {line}
              </div>
            ))}
            
            <div style={{ color: C.gray[400], paddingLeft: 16 }}>{"]"}</div>
            <div style={{ color: C.gray[400] }}>{"}"}</div>
          </div>
        </div>
      </div>

      {/* 右側: ステータス */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 60,
          width: "35%",
        }}
      >
        {/* ツール数カウンター */}
        <div
          style={{
            background: C.gray[900],
            borderRadius: 12,
            padding: 24,
            marginBottom: 20,
            border: `1px solid ${C.gray[800]}`,
          }}
        >
          <div style={{ fontFamily: FONTS.inter, fontSize: 14, color: C.gray[500], marginBottom: 8 }}>
            Tool Definitions
          </div>
          <div style={{ fontFamily: FONTS.poppins, fontSize: 64, fontWeight: 800, color: C.white }}>
            {toolCount}
            <span style={{ fontSize: 24, color: C.gray[500] }}> / 100</span>
          </div>
        </div>

        {/* コンテキストウィンドウゲージ */}
        <div
          style={{
            background: C.gray[900],
            borderRadius: 12,
            padding: 24,
            border: `1px solid ${contextRemaining < 30 ? C.error : C.gray[800]}`,
            transform: `translateX(${glitchOffset}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <span style={{ fontFamily: FONTS.inter, fontSize: 14, color: C.gray[500] }}>
              Context Window
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: gaugeColor,
              }}
            >
              {Math.round(contextRemaining)}%
            </span>
          </div>

          {/* ゲージバー */}
          <div
            style={{
              height: 16,
              background: C.gray[800],
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${contextRemaining}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${gaugeColor}, ${gaugeColor}aa)`,
                borderRadius: 8,
                transition: "background 0.3s",
              }}
            />
          </div>

          {/* 警告テキスト */}
          {contextRemaining < 30 && (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                color: C.error,
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0.5 }}>⚠</span>
              LOW CONTEXT SPACE
            </div>
          )}
        </div>

        {/* 警告バナー */}
        <div
          style={{
            marginTop: 20,
            background: `${C.error}22`,
            border: `1px solid ${C.error}`,
            borderRadius: 12,
            padding: "16px 20px",
            opacity: warningOpacity,
            transform: `translateX(${warningShake}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ fontSize: 28 }}>⚠️</div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.poppins,
                  fontSize: 16,
                  fontWeight: 600,
                  color: C.error,
                }}
              >
                Context Exhaustion
              </div>
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 13,
                  color: C.gray[400],
                  marginTop: 4,
                }}
              >
                Schema definitions consume token space
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 下部のキーメッセージ */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: FONTS.mono,
          fontSize: 18,
          color: C.warning,
          textAlign: "center",
          opacity: lerp(frame, [140, 160], [0, 1]),
          textShadow: `0 0 20px ${C.warning}40`,
        }}
      >
        100 tools = 100 schemas = Context Window Exhaustion
      </div>
    </AbsoluteFill>
  );
};
