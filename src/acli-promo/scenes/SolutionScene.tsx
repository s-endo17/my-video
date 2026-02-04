/**
 * 解決策シーン - 大きな1 + CLIターミナル
 */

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

  // フラッシュ
  const flashOpacity = interpolate(frame, [0, 3, 10], [0.6, 0.6, 0], {
    extrapolateRight: "clamp",
  });

  // 数字カウントダウン 100 → 1
  const numberProgress = lerp(frame, [15, 55], [0, 1], EASE.out);
  const currentNumber = Math.floor(interpolate(numberProgress, [0, 1], [100, 1]));
  const countdownDone = currentNumber === 1;

  const numberScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // カウントダウン完了後に1が左へ移動
  const numberX = countdownDone 
    ? lerp(frame, [55, 80], [0, -300], EASE.out) 
    : 0;

  // ターミナル表示
  const terminalOpacity = lerp(frame, [75, 95], [0, 1]);
  const terminalScale = spring({
    frame: frame - 75,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // ターミナル内のライン表示タイミング
  const line1Opacity = lerp(frame, [100, 110], [0, 1]);
  const line2Opacity = lerp(frame, [115, 125], [0, 1]);
  const line3Opacity = lerp(frame, [135, 145], [0, 1]);
  const line4Opacity = lerp(frame, [150, 160], [0, 1]);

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

      {/* 大きな数字（中央→左へ移動） */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(calc(-50% + ${numberX}px), -50%) scale(${numberScale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 220,
            fontWeight: 900,
            color: countdownDone ? C.primary : C.white,
            lineHeight: 0.85,
          }}
        >
          {currentNumber}
        </div>
        {countdownDone && (
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 16,
              color: C.gray[500],
              letterSpacing: 4,
              marginTop: 15,
              opacity: lerp(frame, [60, 75], [0, 1]),
            }}
          >
            TOOL DEFINITION
          </div>
        )}
      </div>

      {/* ターミナル（右側） */}
      {countdownDone && (
        <div
          style={{
            position: "absolute",
            right: 60,
            top: "50%",
            transform: `translateY(-50%) scale(${terminalScale})`,
            opacity: terminalOpacity,
            width: 620,
          }}
        >
          <div
            style={{
              background: C.terminal.bg,
              borderRadius: 10,
              border: `1px solid ${C.terminal.border}`,
              overflow: "hidden",
            }}
          >
            {/* ヘッダー */}
            <div
              style={{
                background: C.terminal.border,
                padding: "10px 14px",
                display: "flex",
                gap: 8,
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
            </div>

            {/* 内容 */}
            <div
              style={{
                padding: 24,
                fontFamily: FONTS.mono,
                fontSize: 14,
                lineHeight: 1.9,
              }}
            >
              {/* Schema */}
              <div style={{ opacity: line1Opacity, color: C.gray[500] }}>
                # That's the entire schema
              </div>
              <div style={{ opacity: line1Opacity }}>
                <span style={{ color: C.gray[600] }}>{"{"}</span>
                <span style={{ color: C.gray[400] }}> "name": </span>
                <span style={{ color: C.primary }}>"calendar"</span>
                <span style={{ color: C.gray[400] }}>, "arguments": {"{"} "command": </span>
                <span style={{ color: C.accent }}>"string"</span>
                <span style={{ color: C.gray[400] }}> {"}"} </span>
                <span style={{ color: C.gray[600] }}>{"}"}</span>
              </div>

              <div style={{ height: 16 }} />

              {/* help */}
              <div style={{ opacity: line2Opacity }}>
                <span style={{ color: C.primary }}>$</span>
                <span style={{ color: C.white }}> calendar help</span>
              </div>
              <div style={{ opacity: line3Opacity, color: C.gray[400] }}>
                list, create, update, delete, share...
              </div>

              <div style={{ height: 16 }} />

              {/* 実行 */}
              <div style={{ opacity: line4Opacity }}>
                <span style={{ color: C.primary }}>$</span>
                <span style={{ color: C.white }}> calendar create "Meeting" --time 10:00</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 下部メッセージ */}
      <div
        style={{
          position: "absolute",
          left: 80,
          bottom: 50,
          fontFamily: FONTS.inter,
          fontSize: 16,
          color: C.gray[600],
          opacity: line4Opacity,
        }}
      >
        Dynamic discovery. No schema bloat.
      </div>
    </AbsoluteFill>
  );
};
