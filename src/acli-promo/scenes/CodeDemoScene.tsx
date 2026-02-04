/**
 * コードデモシーン - TypeScript コードのタイプライター表示
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

// コードブロック - より自然なタイミング（ランダム性追加）
const CODE_LINES = [
  { text: 'import { defineCommand, arg, registerAcli } from "@lifeprompt/acli"', delay: 0, typeDuration: 25 },
  { text: 'import { z } from "zod"', delay: 28, typeDuration: 12 },
  { text: '', delay: 42, typeDuration: 5 },
  { text: 'const add = defineCommand({', delay: 48, typeDuration: 15 },
  { text: '  description: "Add two numbers",', delay: 65, typeDuration: 18 },
  { text: '  args: {', delay: 85, typeDuration: 8 },
  { text: '    a: arg(z.coerce.number(), { positional: 0 }),', delay: 95, typeDuration: 22 },
  { text: '    b: arg(z.coerce.number(), { positional: 1 }),', delay: 120, typeDuration: 22 },
  { text: '  },', delay: 145, typeDuration: 5 },
  { text: '  handler: async ({ a, b }) => ({ result: a + b }),', delay: 152, typeDuration: 25 },
  { text: '})', delay: 180, typeDuration: 5 },
];

// シンタックスハイライト
const highlightCode = (line: string) => {
  const keywords = ['import', 'from', 'const', 'async'];
  const functions = ['defineCommand', 'arg', 'registerAcli'];
  const types = ['z', 'coerce', 'number'];
  
  let result: React.ReactNode[] = [];
  let remaining = line;
  let key = 0;
  
  // 簡易的なトークン化
  const patterns = [
    { regex: /(import|from|const|async)/g, color: C.secondary },
    { regex: /(defineCommand|arg|registerAcli)/g, color: C.primary },
    { regex: /("[^"]*")/g, color: C.primary },
    { regex: /(z\.coerce\.number)/g, color: C.accent },
    { regex: /(description|args|handler|positional)/g, color: C.white },
    { regex: /(\d+)/g, color: C.accent },
    { regex: /(\/\/.*)/g, color: C.gray[500] },
  ];
  
  // シンプルなハイライト（行全体を返す）
  if (line.includes('import')) {
    return (
      <>
        <span style={{ color: C.secondary }}>import</span>
        <span style={{ color: C.white }}> {"{"} defineCommand, arg, registerAcli {"}"} </span>
        <span style={{ color: C.secondary }}>from</span>
        <span style={{ color: C.primary }}> &quot;@lifeprompt/acli&quot;</span>
      </>
    );
  }
  
  if (line.includes('from "zod"')) {
    return (
      <>
        <span style={{ color: C.secondary }}>import</span>
        <span style={{ color: C.white }}> {"{"} z {"}"} </span>
        <span style={{ color: C.secondary }}>from</span>
        <span style={{ color: C.primary }}> &quot;zod&quot;</span>
      </>
    );
  }
  
  if (line.includes('const add')) {
    return (
      <>
        <span style={{ color: C.secondary }}>const</span>
        <span style={{ color: C.accent }}> add</span>
        <span style={{ color: C.white }}> = </span>
        <span style={{ color: C.primary }}>defineCommand</span>
        <span style={{ color: C.white }}>({"{"}</span>
      </>
    );
  }
  
  if (line.includes('description')) {
    return (
      <>
        <span style={{ color: C.white }}>  description: </span>
        <span style={{ color: C.primary }}>&quot;Add two numbers&quot;</span>
        <span style={{ color: C.white }}>,</span>
      </>
    );
  }
  
  if (line.includes('args: {')) {
    return <span style={{ color: C.white }}>  args: {"{"}</span>;
  }
  
  if (line.includes('positional: 0')) {
    return (
      <>
        <span style={{ color: C.white }}>    a: </span>
        <span style={{ color: C.primary }}>arg</span>
        <span style={{ color: C.white }}>(</span>
        <span style={{ color: C.accent }}>z.coerce.number</span>
        <span style={{ color: C.white }}>(), {"{"} positional: </span>
        <span style={{ color: C.accent }}>0</span>
        <span style={{ color: C.white }}> {"}"}),</span>
      </>
    );
  }
  
  if (line.includes('positional: 1')) {
    return (
      <>
        <span style={{ color: C.white }}>    b: </span>
        <span style={{ color: C.primary }}>arg</span>
        <span style={{ color: C.white }}>(</span>
        <span style={{ color: C.accent }}>z.coerce.number</span>
        <span style={{ color: C.white }}>(), {"{"} positional: </span>
        <span style={{ color: C.accent }}>1</span>
        <span style={{ color: C.white }}> {"}"}),</span>
      </>
    );
  }
  
  if (line === '  },') {
    return <span style={{ color: C.white }}>  {"}"},</span>;
  }
  
  if (line.includes('handler')) {
    return (
      <>
        <span style={{ color: C.white }}>  </span>
        <span style={{ color: C.secondary }}>handler</span>
        <span style={{ color: C.white }}>: </span>
        <span style={{ color: C.secondary }}>async</span>
        <span style={{ color: C.white }}> ({"{"} a, b {"}"}) {"=>"} ({"{"} </span>
        <span style={{ color: C.accent }}>result</span>
        <span style={{ color: C.white }}>: a + b {"}"}),</span>
      </>
    );
  }
  
  if (line === '})') {
    return <span style={{ color: C.white }}>{"}"})</span>;
  }
  
  return <span style={{ color: C.gray[400] }}>{line}</span>;
};

export const CodeDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ターミナルウィンドウ登場
  const windowScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // 右側: 実行結果 - 調整されたタイミング
  const resultOpacity = lerp(frame, [185, 188], [0, 1]);
  const resultScale = spring({
    frame: frame - 185,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // カーソル点滅 - より自然な速度
  const cursorVisible = Math.floor(frame / 12) % 2 === 0;
  
  // 現在タイピング中のラインを追跡
  const currentLineIndex = CODE_LINES.findIndex(
    (line) => frame >= line.delay && frame < line.delay + (line.typeDuration || 15)
  );
  const lastCompletedLine = CODE_LINES.reduce((max, line, i) => {
    return frame >= line.delay + (line.typeDuration || 15) ? i : max;
  }, -1);
  
  // 各行の進捗を計算
  const getLineProgress = (lineIndex: number) => {
    const line = CODE_LINES[lineIndex];
    if (!line) return 1;
    const duration = line.typeDuration || 15;
    return Math.min(1, Math.max(0, (frame - line.delay) / duration));
  };

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 背景グラデーション */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 20% 80%, ${C.secondary}15 0%, transparent 50%)`,
        }}
      />

      {/* 左側: コードエディタ */}
      <div
        style={{
          position: "absolute",
          left: 50,
          top: "50%",
          transform: `translateY(-50%) scale(${windowScale})`,
          width: 700,
        }}
      >
        {/* ターミナルウィンドウ */}
        <div
          style={{
            background: C.terminal.bg,
            borderRadius: 12,
            border: `1px solid ${C.terminal.border}`,
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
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
              math-cli.ts
            </span>
          </div>

          {/* コードエリア */}
          <div
            style={{
              padding: 20,
              fontFamily: FONTS.mono,
              fontSize: 14,
              lineHeight: 1.8,
              minHeight: 350,
            }}
          >
            {CODE_LINES.map((line, i) => {
              const progress = getLineProgress(i);
              const isTyping = i === currentLineIndex;
              const isCompleted = i <= lastCompletedLine;
              const shouldShow = frame >= line.delay - 5;
              
              // 文字単位でのタイピング効果
              const visibleChars = isCompleted 
                ? line.text.length 
                : Math.floor(progress * line.text.length);

              if (!shouldShow) return null;

              return (
                <div
                  key={`code-${i}`}
                  style={{
                    opacity: isCompleted ? 1 : progress > 0 ? 1 : 0,
                    minHeight: 25,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {/* 完了した行は通常表示、タイピング中は部分表示 */}
                  {isCompleted ? (
                    highlightCode(line.text)
                  ) : (
                    <span style={{ color: C.gray[400] }}>
                      {line.text.slice(0, visibleChars)}
                    </span>
                  )}
                  {/* カーソル - タイピング中のみ表示 */}
                  {isTyping && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 2,
                        height: 18,
                        background: C.primary,
                        marginLeft: 1,
                        opacity: cursorVisible ? 1 : 0.3,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ラベル */}
        <div
          style={{
            marginTop: 20,
            fontFamily: FONTS.inter,
            fontSize: 14,
            color: C.gray[500],
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ color: C.primary }}>●</span>
          Type-safe with full TypeScript inference
        </div>
      </div>

      {/* 右側: 実行結果 */}
      <div
        style={{
          position: "absolute",
          right: 50,
          top: "50%",
          transform: `translateY(-50%) scale(${resultScale})`,
          opacity: resultOpacity,
          width: 450,
        }}
      >
        {/* AI Agent呼び出し */}
        <div
          style={{
            background: C.gray[900],
            borderRadius: 12,
            padding: 24,
            border: `1px solid ${C.gray[800]}`,
            marginBottom: 20,
          }}
        >
          <div style={{ fontFamily: FONTS.inter, fontSize: 14, color: C.gray[500], marginBottom: 15 }}>
            AI Agent (Claude) calls:
          </div>
          <div
            style={{
              background: C.terminal.bg,
              borderRadius: 8,
              padding: 16,
              fontFamily: FONTS.mono,
              fontSize: 13,
            }}
          >
            <div style={{ color: C.gray[500] }}>{"{"}</div>
            <div style={{ paddingLeft: 16 }}>
              <span style={{ color: C.gray[400] }}>&quot;name&quot;: </span>
              <span style={{ color: C.primary }}>&quot;math&quot;</span>
              <span style={{ color: C.gray[400] }}>,</span>
            </div>
            <div style={{ paddingLeft: 16 }}>
              <span style={{ color: C.gray[400] }}>&quot;arguments&quot;: {"{"} &quot;command&quot;: </span>
              <span style={{ color: C.accent }}>&quot;add 10 20&quot;</span>
              <span style={{ color: C.gray[400] }}> {"}"}</span>
            </div>
            <div style={{ color: C.gray[500] }}>{"}"}</div>
          </div>
        </div>

        {/* レスポンス */}
        <div
          style={{
            background: `${C.success}15`,
            borderRadius: 12,
            padding: 24,
            border: `1px solid ${C.success}40`,
          }}
        >
          <div style={{ fontFamily: FONTS.inter, fontSize: 14, color: C.success, marginBottom: 15 }}>
            Response:
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: C.white,
            }}
          >
            {"{"} <span style={{ color: C.accent }}>result</span>: <span style={{ color: C.success }}>30</span> {"}"}
          </div>
        </div>

        {/* 追加の呼び出し例 */}
        <div
          style={{
            marginTop: 20,
            fontFamily: FONTS.mono,
            fontSize: 13,
            color: C.gray[500],
          }}
        >
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: C.gray[600] }}>$</span> math help
            <span style={{ color: C.gray[600] }}> → Available commands...</span>
          </div>
          <div>
            <span style={{ color: C.gray[600] }}>$</span> math schema add
            <span style={{ color: C.gray[600] }}> → JSON Schema...</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
