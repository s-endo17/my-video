/**
 * 解決策シーン - ACLIは1つのシンプルな定義
 */

import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

// ACLIのシンプルなスキーマ
const ACLI_SCHEMA = `{
  "name": "calendar",
  "arguments": {
    "command": "string"
  }
}`;

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // フラッシュ
  const flashOpacity = interpolate(frame, [0, 3, 10], [0.6, 0.6, 0], {
    extrapolateRight: "clamp",
  });

  // タイトル
  const titleOpacity = lerp(frame, [15, 35], [0, 1]);
  const titleX = lerp(frame, [15, 40], [40, 0], EASE.out);

  // 数字カウントダウン 100 → 1
  const numberProgress = lerp(frame, [40, 80], [0, 1], EASE.out);
  const currentNumber = Math.floor(interpolate(numberProgress, [0, 1], [100, 1]));

  const numberScale = spring({
    frame: frame - 40,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // コード表示
  const codeOpacity = lerp(frame, [90, 110], [0, 1]);
  const codeScale = spring({
    frame: frame - 90,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // help説明
  const helpOpacity = lerp(frame, [140, 160], [0, 1]);

  const lines = ACLI_SCHEMA.split('\n');

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* フラッシュ */}
      <AbsoluteFill
        style={{
          background: C.primary,
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />

      {/* タイトル */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 48,
            fontWeight: 700,
            color: C.primary,
          }}
        >
          ACLI
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 22,
            color: C.gray[400],
            marginTop: 8,
          }}
        >
          One tool. All commands.
        </div>
      </div>

      {/* 中央の数字 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "45%",
          transform: `translate(-50%, -50%) scale(${numberScale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 200,
            fontWeight: 900,
            color: currentNumber === 1 ? C.primary : C.white,
            lineHeight: 0.9,
          }}
        >
          {currentNumber}
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 18,
            color: C.gray[500],
            letterSpacing: 4,
            marginTop: 10,
          }}
        >
          {currentNumber === 1 ? "TOOL DEFINITION" : "TOOL DEFINITIONS"}
        </div>
      </div>

      {/* シンプルなコード */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: "50%",
          transform: `translateY(-50%) scale(${codeScale})`,
          opacity: codeOpacity,
        }}
      >
        <div
          style={{
            background: C.terminal.bg,
            borderRadius: 10,
            border: `1px solid ${C.primary}40`,
            padding: 24,
            width: 340,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              color: C.gray[600],
              marginBottom: 12,
            }}
          >
            // That's it.
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              lineHeight: 1.6,
              whiteSpace: "pre",
            }}
          >
            {lines.map((line, i) => (
              <div
                key={`acli-${i}`}
                style={{
                  color: line.includes('"name"') ? C.primary :
                         line.includes('"command"') ? C.accent :
                         C.gray[400],
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* help説明 */}
      <div
        style={{
          position: "absolute",
          left: 80,
          bottom: 80,
          opacity: helpOpacity,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            color: C.gray[400],
          }}
        >
          <span style={{ color: C.primary }}>$</span> calendar help
          <span style={{ color: C.gray[600] }}> → list, create, update, delete...</span>
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 14,
            color: C.gray[600],
            marginTop: 10,
          }}
        >
          Dynamic discovery. No schema bloat.
        </div>
      </div>
    </AbsoluteFill>
  );
};
