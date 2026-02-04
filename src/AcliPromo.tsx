import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { linearTiming, springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useMemo } from "react";
import {
    AbsoluteFill,
    Easing,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

// フォント
const { fontFamily: interFont } = loadInter();
const { fontFamily: monoFont } = loadJetBrainsMono();
const { fontFamily: poppinsFont } = loadPoppins();

// カラーパレット
const COLORS = {
  primary: "#10b981",      // エメラルドグリーン
  secondary: "#6366f1",    // インディゴ
  accent: "#f59e0b",       // アンバー
  terminal: "#0d1117",     // GitHub Dark
  terminalBorder: "#30363d",
  success: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",
  dark: "#0f172a",
  darker: "#020617",
  light: "#f8fafc",
  muted: "#94a3b8",
  code: "#1e293b",
};

// ===================
// ターミナルウィンドウ
// ===================
const TerminalWindow: React.FC<{
  children: React.ReactNode;
  title?: string;
  scale?: number;
}> = ({ children, title = "Terminal", scale = 1 }) => {
  return (
    <div
      style={{
        background: COLORS.terminal,
        borderRadius: 12,
        border: `1px solid ${COLORS.terminalBorder}`,
        overflow: "hidden",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        transform: `scale(${scale})`,
        width: 700,
      }}
    >
      {/* Title bar */}
      <div
        style={{
          background: COLORS.terminalBorder,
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
        <div
          style={{
            fontFamily: interFont,
            fontSize: 13,
            color: COLORS.muted,
            marginLeft: 8,
          }}
        >
          {title}
        </div>
      </div>
      {/* Content */}
      <div
        style={{
          padding: 20,
          fontFamily: monoFont,
          fontSize: 14,
          lineHeight: 1.6,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ===================
// タイピングアニメーション
// ===================
const TypedCode: React.FC<{
  code: string;
  startFrame: number;
  charFrames?: number;
  color?: string;
}> = ({ code, startFrame, charFrames = 1, color = COLORS.light }) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);
  const typedChars = Math.min(code.length, Math.floor(localFrame / charFrames));

  return (
    <span style={{ color }}>
      {code.slice(0, typedChars)}
      {typedChars < code.length && (
        <span
          style={{
            opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
            color: COLORS.primary,
          }}
        >
          █
        </span>
      )}
    </span>
  );
};

// ===================
// シーン1: タイトル
// ===================
const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    delay: 10,
    config: { damping: 12 },
  });

  const taglineOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [40, 70], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // パーティクル背景
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      x: (i * 137.5) % 100,
      y: (i * 89.3) % 100,
      size: 2 + (i % 4) * 2,
      speed: 0.5 + (i % 3) * 0.3,
    }));
  }, []);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 30% 20%, #064e3b 0%, ${COLORS.darker} 50%)`,
      }}
    >
      {/* パーティクル */}
      {particles.map((p) => {
        const y = (p.y + frame * p.speed * 0.1) % 120 - 10;
        return (
          <div
            key={`p-${p.x.toFixed(2)}-${p.y.toFixed(2)}`}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: COLORS.primary,
              opacity: 0.3,
            }}
          />
        );
      })}

      {/* ロゴ */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `scale(${logoScale})`, textAlign: "center" }}>
          {/* ACLI ロゴテキスト */}
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 120,
              fontWeight: 900,
              color: COLORS.light,
              letterSpacing: -4,
              textShadow: `0 0 80px ${COLORS.primary}`,
            }}
          >
            ACLI
          </div>

          {/* サブタイトル */}
          <div
            style={{
              fontFamily: interFont,
              fontSize: 28,
              color: COLORS.primary,
              marginTop: -10,
              letterSpacing: 8,
              opacity: taglineOpacity,
              transform: `translateY(${taglineY}px)`,
            }}
          >
            AGENT CLI
          </div>

          {/* タグライン */}
          <div
            style={{
              fontFamily: interFont,
              fontSize: 20,
              color: COLORS.muted,
              marginTop: 30,
              opacity: taglineOpacity,
              transform: `translateY(${taglineY}px)`,
            }}
          >
            Lightweight CLI Protocol for AI Agents
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン2: 問題提起
// ===================
const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const codeAppear = spring({
    frame,
    fps,
    delay: 30,
    config: { damping: 15 },
  });

  const warningOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const jsonCode = `// Traditional MCP: 100 tools = 100 schemas
{
  "tools": [
    { "name": "calendar_list", "inputSchema": {...} },
    { "name": "calendar_create", "inputSchema": {...} },
    { "name": "drive_list", "inputSchema": {...} },
    { "name": "drive_upload", "inputSchema": {...} },
    { "name": "gmail_send", "inputSchema": {...} },
    // ... 95 more tools
  ]
}`;

  return (
    <AbsoluteFill
      style={{
        background: COLORS.darker,
        padding: 60,
      }}
    >
      {/* タイトル */}
      <div
        style={{
          fontFamily: poppinsFont,
          fontSize: 48,
          fontWeight: 700,
          color: COLORS.light,
          marginBottom: 40,
          opacity: titleOpacity,
        }}
      >
        The Problem with Traditional MCP
      </div>

      {/* コードブロック */}
      <div style={{ transform: `scale(${codeAppear})`, transformOrigin: "top left" }}>
        <TerminalWindow title="mcp-config.json">
          <pre style={{ margin: 0, color: COLORS.muted }}>
            {jsonCode.split("\n").map((line, i) => (
              <div key={`json-${line.slice(0, 20).replace(/\s/g, "")}-${i}`}>
                {line.includes("100 tools") ? (
                  <span style={{ color: COLORS.warning }}>{line}</span>
                ) : line.includes("...") ? (
                  <span style={{ color: COLORS.error }}>{line}</span>
                ) : (
                  line
                )}
              </div>
            ))}
          </pre>
        </TerminalWindow>
      </div>

      {/* 警告メッセージ */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 60,
          right: 60,
          opacity: warningOpacity,
        }}
      >
        <div
          style={{
            background: `${COLORS.error}22`,
            border: `1px solid ${COLORS.error}`,
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 32 }}>⚠️</div>
          <div>
            <div
              style={{
                fontFamily: poppinsFont,
                fontSize: 18,
                fontWeight: 600,
                color: COLORS.error,
              }}
            >
              Context Window Exhaustion
            </div>
            <div
              style={{
                fontFamily: interFont,
                fontSize: 14,
                color: COLORS.muted,
                marginTop: 4,
              }}
            >
              Each tool definition consumes precious context space
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン3: ソリューション
// ===================
const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    delay: 0,
    config: { damping: 12 },
  });

  const codeAppear = spring({
    frame,
    fps,
    delay: 25,
    config: { damping: 15 },
  });

  const successOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 70% 80%, #064e3b 0%, ${COLORS.darker} 50%)`,
        padding: 60,
      }}
    >
      {/* タイトル */}
      <div
        style={{
          fontFamily: poppinsFont,
          fontSize: 48,
          fontWeight: 700,
          color: COLORS.primary,
          marginBottom: 40,
          transform: `scale(${titleScale})`,
          transformOrigin: "left center",
        }}
      >
        ACLI Solution: One Tool, All Commands
      </div>

      {/* コードブロック */}
      <div style={{ transform: `scale(${codeAppear})`, transformOrigin: "top left" }}>
        <TerminalWindow title="acli-config.json">
          <pre style={{ margin: 0 }}>
            <span style={{ color: COLORS.muted }}>{"// ACLI: 1 tool = minimal context\n"}</span>
            <span style={{ color: COLORS.muted }}>{"{\n"}</span>
            <span style={{ color: COLORS.muted }}>{'  "name": '}</span>
            <span style={{ color: COLORS.primary }}>{'"math"'}</span>
            <span style={{ color: COLORS.muted }}>{",\n"}</span>
            <span style={{ color: COLORS.muted }}>{'  "arguments": { "command": '}</span>
            <span style={{ color: COLORS.accent }}>{'"string"'}</span>
            <span style={{ color: COLORS.muted }}>{" }\n"}</span>
            <span style={{ color: COLORS.muted }}>{"}\n\n"}</span>
            <span style={{ color: COLORS.success }}>{"// Agents discover via 'help'\n"}</span>
            <span style={{ color: COLORS.light }}>{"math "}</span>
            <span style={{ color: COLORS.primary }}>{"help"}</span>
            <span style={{ color: COLORS.muted }}>{" → Available: add, multiply, divide..."}</span>
          </pre>
        </TerminalWindow>
      </div>

      {/* 成功メッセージ */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 60,
          right: 60,
          opacity: successOpacity,
        }}
      >
        <div
          style={{
            background: `${COLORS.success}22`,
            border: `1px solid ${COLORS.success}`,
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 32 }}>✨</div>
          <div>
            <div
              style={{
                fontFamily: poppinsFont,
                fontSize: 18,
                fontWeight: 600,
                color: COLORS.success,
              }}
            >
              Context Window Optimized
            </div>
            <div
              style={{
                fontFamily: interFont,
                fontSize: 14,
                color: COLORS.muted,
                marginTop: 4,
              }}
            >
              Dynamic discovery via help & schema commands
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン4: コードデモ
// ===================
const CodeDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const terminalScale = spring({
    frame,
    fps,
    delay: 10,
    config: { damping: 15 },
  });

  const code1 = 'import { defineCommand, arg, registerAcli } from "@lifeprompt/acli"';
  const code2 = 'import { z } from "zod"';
  const code3 = "";
  const code4 = "const add = defineCommand({";
  const code5 = '  description: "Add two numbers",';
  const code6 = "  args: {";
  const code7 = "    a: arg(z.coerce.number(), { positional: 0 }),";
  const code8 = "    b: arg(z.coerce.number(), { positional: 1 }),";
  const code9 = "  },";
  const code10 = "  handler: async ({ a, b }) => ({ result: a + b }),";
  const code11 = "})";

  const allCode = [code1, code2, code3, code4, code5, code6, code7, code8, code9, code10, code11];
  const lineDelay = 8;

  return (
    <AbsoluteFill
      style={{
        background: COLORS.darker,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ transform: `scale(${terminalScale})` }}>
        <TerminalWindow title="math-cli.ts" scale={1.1}>
          {allCode.map((line, i) => {
            const startFrame = 20 + i * lineDelay;
            const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={`code-${line.slice(0, 15).replace(/\s/g, "")}-${i}`}
                style={{
                  opacity,
                  minHeight: 22,
                }}
              >
                {line.includes("import") && (
                  <>
                    <span style={{ color: COLORS.secondary }}>import</span>
                    <span style={{ color: COLORS.light }}>
                      {line.replace("import", "").split("from")[0]}
                    </span>
                    <span style={{ color: COLORS.secondary }}>from</span>
                    <span style={{ color: COLORS.primary }}>
                      {line.split("from")[1]}
                    </span>
                  </>
                )}
                {line.includes("const") && (
                  <>
                    <span style={{ color: COLORS.secondary }}>const </span>
                    <span style={{ color: COLORS.accent }}>add</span>
                    <span style={{ color: COLORS.light }}> = </span>
                    <span style={{ color: COLORS.primary }}>defineCommand</span>
                    <span style={{ color: COLORS.light }}>{"({"}</span>
                  </>
                )}
                {line.includes("description") && (
                  <>
                    <span style={{ color: COLORS.light }}>{"  "}</span>
                    <span style={{ color: COLORS.light }}>description</span>
                    <span style={{ color: COLORS.light }}>{": "}</span>
                    <span style={{ color: COLORS.primary }}>{'"Add two numbers"'}</span>
                    <span style={{ color: COLORS.light }}>,</span>
                  </>
                )}
                {line.includes("args: {") && (
                  <span style={{ color: COLORS.light }}>{"  args: {"}</span>
                )}
                {line.includes("positional: 0") && (
                  <>
                    <span style={{ color: COLORS.light }}>{"    a: "}</span>
                    <span style={{ color: COLORS.primary }}>arg</span>
                    <span style={{ color: COLORS.light }}>(z.coerce.</span>
                    <span style={{ color: COLORS.accent }}>number</span>
                    <span style={{ color: COLORS.light }}>(), {"{ positional: "}</span>
                    <span style={{ color: COLORS.warning }}>0</span>
                    <span style={{ color: COLORS.light }}>{" }),"}
                    </span>
                  </>
                )}
                {line.includes("positional: 1") && (
                  <>
                    <span style={{ color: COLORS.light }}>{"    b: "}</span>
                    <span style={{ color: COLORS.primary }}>arg</span>
                    <span style={{ color: COLORS.light }}>(z.coerce.</span>
                    <span style={{ color: COLORS.accent }}>number</span>
                    <span style={{ color: COLORS.light }}>(), {"{ positional: "}</span>
                    <span style={{ color: COLORS.warning }}>1</span>
                    <span style={{ color: COLORS.light }}>{" }),"}
                    </span>
                  </>
                )}
                {line === "  }," && <span style={{ color: COLORS.light }}>{"  },"}</span>}
                {line.includes("handler") && (
                  <>
                    <span style={{ color: COLORS.light }}>{"  "}</span>
                    <span style={{ color: COLORS.secondary }}>handler</span>
                    <span style={{ color: COLORS.light }}>{": "}</span>
                    <span style={{ color: COLORS.secondary }}>async</span>
                    <span style={{ color: COLORS.light }}>{" ({ a, b }) => ({ "}</span>
                    <span style={{ color: COLORS.accent }}>result</span>
                    <span style={{ color: COLORS.light }}>{": a + b }),"}</span>
                  </>
                )}
                {line === "})" && <span style={{ color: COLORS.light }}>{"})"}</span>}
              </div>
            );
          })}
        </TerminalWindow>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン5: 機能紹介
// ===================
const FeatureCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  delay: number;
  color: string;
}> = ({ icon, title, description, delay, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    delay,
    config: { damping: 15 },
  });

  const y = interpolate(scale, [0, 1], [50, 0]);

  return (
    <div
      style={{
        background: `${color}11`,
        border: `1px solid ${color}44`,
        borderRadius: 16,
        padding: 24,
        width: 280,
        transform: `scale(${scale}) translateY(${y}px)`,
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
      <div
        style={{
          fontFamily: poppinsFont,
          fontSize: 18,
          fontWeight: 600,
          color: COLORS.light,
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 13,
          color: COLORS.muted,
          lineHeight: 1.5,
        }}
      >
        {description}
      </div>
    </div>
  );
};

const FeaturesScene: React.FC = () => {
  const features = [
    {
      icon: "🎯",
      title: "Single Tool per Domain",
      description: "One MCP tool handles all related commands",
      color: COLORS.primary,
    },
    {
      icon: "🔍",
      title: "Dynamic Discovery",
      description: "Agents learn via help & schema",
      color: COLORS.secondary,
    },
    {
      icon: "🔒",
      title: "Shell-less Security",
      description: "No shell execution, zero injection risk",
      color: COLORS.error,
    },
    {
      icon: "📝",
      title: "Type-safe with Zod",
      description: "Full TypeScript inference",
      color: COLORS.accent,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, #1e1b4b 0%, ${COLORS.darker} 70%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
        }}
      >
        {features.map((feature, i) => (
          <FeatureCard key={feature.title} {...feature} delay={i * 12} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン6: インストール
// ===================
const InstallScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const terminalScale = spring({
    frame,
    fps,
    delay: 10,
    config: { damping: 15 },
  });

  const command = "npm install @lifeprompt/acli zod";
  const typingComplete = frame > 50;

  return (
    <AbsoluteFill
      style={{
        background: COLORS.darker,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 42,
            fontWeight: 700,
            color: COLORS.light,
            marginBottom: 40,
          }}
        >
          Get Started in Seconds
        </div>

        <div style={{ transform: `scale(${terminalScale})` }}>
          <TerminalWindow title="Terminal">
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: COLORS.primary }}>$</span>
              <TypedCode code={command} startFrame={20} charFrames={2} />
            </div>
            {typingComplete && (
              <div style={{ marginTop: 16, color: COLORS.success }}>
                ✓ Ready to build AI-powered CLIs!
              </div>
            )}
          </TerminalWindow>
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: 18,
            color: COLORS.muted,
            marginTop: 40,
            opacity: typingComplete ? 1 : 0,
          }}
        >
          github.com/lifeprompt-team/acli
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン7: エンディング
// ===================
const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    delay: 10,
    config: { damping: 10 },
  });

  const glowIntensity = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [0.5, 1]
  );

  const taglineOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, #064e3b 0%, ${COLORS.darker} 60%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center", transform: `scale(${logoScale})` }}>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 100,
            fontWeight: 900,
            color: COLORS.light,
            textShadow: `0 0 ${60 * glowIntensity}px ${COLORS.primary}`,
          }}
        >
          ACLI
        </div>

        <div
          style={{
            fontFamily: interFont,
            fontSize: 24,
            color: COLORS.primary,
            marginTop: 10,
            letterSpacing: 6,
          }}
        >
          AGENT CLI
        </div>

        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 28,
            color: COLORS.light,
            marginTop: 40,
            opacity: taglineOpacity,
          }}
        >
          Build AI-Powered CLIs with Ease
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: 16,
            color: COLORS.muted,
            marginTop: 30,
            opacity: taglineOpacity,
          }}
        >
          @lifeprompt/acli
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// フラッシュオーバーレイ
// ===================
const FlashOverlay: React.FC<{
  color1?: string;
  color2?: string;
}> = ({ color1 = COLORS.primary, color2 = COLORS.secondary }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = frame / durationInFrames;
  const opacity = progress < 0.5
    ? interpolate(progress, [0, 0.5], [0, 0.7], { extrapolateRight: "clamp" })
    : interpolate(progress, [0.5, 1], [0.7, 0], { extrapolateLeft: "clamp" });

  const scale = interpolate(progress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, ${color1}cc, ${color2}88, transparent)`,
        opacity,
        transform: `scale(${scale})`,
        mixBlendMode: "screen",
      }}
    />
  );
};

// ===================
// メインコンポジション
// ===================
export const AcliPromo: React.FC = () => {
  return (
    <TransitionSeries>
      {/* シーン1: タイトル */}
      <TransitionSeries.Sequence durationInFrames={120}>
        <TitleScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      {/* シーン2: 問題提起 */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <ProblemScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Overlay durationInFrames={30}>
        <FlashOverlay color1={COLORS.error} color2={COLORS.warning} />
      </TransitionSeries.Overlay>

      {/* シーン3: ソリューション */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <SolutionScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 20 })}
      />

      {/* シーン4: コードデモ */}
      <TransitionSeries.Sequence durationInFrames={180}>
        <CodeDemoScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 25 })}
      />

      {/* シーン5: 機能紹介 */}
      <TransitionSeries.Sequence durationInFrames={120}>
        <FeaturesScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Overlay durationInFrames={25}>
        <FlashOverlay color1={COLORS.primary} color2={COLORS.secondary} />
      </TransitionSeries.Overlay>

      {/* シーン6: インストール */}
      <TransitionSeries.Sequence durationInFrames={120}>
        <InstallScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 20 })}
      />

      {/* シーン7: エンディング */}
      <TransitionSeries.Sequence durationInFrames={120}>
        <EndingScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
