/**
 * インストールシーン - シンプルなターミナル
 */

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
  const titleOpacity = lerp(frame, [5, 25], [0, 1]);
  const titleX = lerp(frame, [5, 30], [30, 0], EASE.out);

  // ターミナル
  const terminalScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // タイピング
  const command = "npm install @lifeprompt/acli zod";
  const typingDuration = command.length * 2;
  const typedChars = Math.min(
    command.length,
    Math.floor(lerp(frame, [40, 40 + typingDuration], [0, command.length]))
  );
  const displayCommand = command.slice(0, typedChars);
  const typingComplete = typedChars >= command.length;

  // カーソル
  const cursorVisible = !typingComplete && Math.floor(frame / 12) % 2 === 0;

  // 完了メッセージ
  const doneOpacity = lerp(frame, [120, 135], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* タイトル */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 120,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 48,
            fontWeight: 600,
            color: C.white,
          }}
        >
          Get started
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 20,
            color: C.gray[500],
            marginTop: 10,
          }}
        >
          One command
        </div>
      </div>

      {/* ターミナル */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: "50%",
          transform: `translateY(-30%) scale(${terminalScale})`,
          width: 700,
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
              gap: 7,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c93f" }} />
          </div>

          {/* コマンド */}
          <div style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.primary }}>$</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.white, marginLeft: 12 }}>
                {displayCommand}
              </span>
              {!typingComplete && (
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: 20,
                    background: C.primary,
                    marginLeft: 2,
                    opacity: cursorVisible ? 1 : 0,
                  }}
                />
              )}
            </div>

            {/* 完了 */}
            {typingComplete && (
              <div
                style={{
                  marginTop: 16,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  color: C.success,
                  opacity: doneOpacity,
                }}
              >
                added 2 packages
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GitHub */}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 60,
          fontFamily: FONTS.mono,
          fontSize: 14,
          color: C.gray[600],
          opacity: lerp(frame, [130, 145], [0, 1]),
        }}
      >
        github.com/lifeprompt-team/acli
      </div>
    </AbsoluteFill>
  );
};
