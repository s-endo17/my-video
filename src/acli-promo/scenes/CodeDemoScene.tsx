/**
 * コードデモシーン - シンプルなコード表示
 */

import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

// コード行
const CODE_LINES = [
  { text: 'const add = defineCommand({', delay: 0 },
  { text: '  description: "Add two numbers",', delay: 15 },
  { text: '  args: {', delay: 30 },
  { text: '    a: arg(z.coerce.number()),', delay: 45 },
  { text: '    b: arg(z.coerce.number()),', delay: 60 },
  { text: '  },', delay: 75 },
  { text: '  handler: ({ a, b }) => a + b,', delay: 90 },
  { text: '})', delay: 105 },
];

export const CodeDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // タイトル
  const titleOpacity = lerp(frame, [5, 25], [0, 1]);
  const titleX = lerp(frame, [5, 30], [30, 0], EASE.out);

  // コードウィンドウ
  const windowScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // 使用例
  const usageOpacity = lerp(frame, [140, 160], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* タイトル */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 80,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 42,
            fontWeight: 600,
            color: C.white,
          }}
        >
          Type-safe commands
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 18,
            color: C.gray[500],
            marginTop: 8,
          }}
        >
          Zod validation built-in
        </div>
      </div>

      {/* コードウィンドウ */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 200,
          transform: `scale(${windowScale})`,
          transformOrigin: "top left",
        }}
      >
        <div
          style={{
            background: C.terminal.bg,
            borderRadius: 10,
            border: `1px solid ${C.terminal.border}`,
            width: 600,
            overflow: "hidden",
          }}
        >
          {/* ヘッダー */}
          <div
            style={{
              background: C.terminal.border,
              padding: "10px 14px",
              display: "flex",
              gap: 7,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: C.gray[500], marginLeft: 10 }}>
              add.ts
            </span>
          </div>

          {/* コード */}
          <div style={{ padding: 20, fontFamily: FONTS.mono, fontSize: 15, lineHeight: 1.7 }}>
            {CODE_LINES.map((line, i) => {
              const opacity = lerp(frame, [line.delay + 20, line.delay + 35], [0, 1]);
              return (
                <div
                  key={`line-${i}`}
                  style={{
                    opacity,
                    color: C.gray[300],
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 使用例 */}
      <div
        style={{
          position: "absolute",
          right: 100,
          bottom: 150,
          opacity: usageOpacity,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            color: C.gray[400],
          }}
        >
          <span style={{ color: C.primary }}>$</span> math add 10 20
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 32,
            fontWeight: 600,
            color: C.white,
            marginTop: 10,
          }}
        >
          30
        </div>
      </div>
    </AbsoluteFill>
  );
};
