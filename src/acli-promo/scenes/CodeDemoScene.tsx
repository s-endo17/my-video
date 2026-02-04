/**
 * コードデモシーン - チャット風UI (User右 / Agent左)
 */

import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { C, FONTS, lerp } from "../constants";

// ストリームテキスト（1文字ずつ表示）
const StreamText: React.FC<{
  text: string;
  startFrame: number;
  charsPerFrame?: number;
  color?: string;
}> = ({ text, startFrame, charsPerFrame = 0.8, color = C.gray[300] }) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const visibleChars = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  const showCursor = visibleChars < text.length && elapsed > 0;
  
  return (
    <span style={{ color }}>
      {text.slice(0, visibleChars)}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: "1em",
            background: C.gray[400],
            marginLeft: 2,
          }}
        />
      )}
    </span>
  );
};

// AIアイコン（シンプルなsparkles風）
const AIIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg
    width="400"
    height="400"
    viewBox="0 0 24 24"
    fill="none"
    style={{ opacity }}
  >
    <path
      d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"
      fill={C.primary}
    />
    <path
      d="M19 14L19.75 16.25L22 17L19.75 17.75L19 20L18.25 17.75L16 17L18.25 16.25L19 14Z"
      fill={C.secondary}
    />
  </svg>
);

export const CodeDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // タイミング
  const userStart = 5;
  const think1Start = 25;
  const term1Start = 55;
  const helpShow = 70;
  const understandStart = 85;
  const think2Start = 100;
  const term2Start = 135;
  const resultShow = 155;

  // Opacity & Scale
  const userOpacity = lerp(frame, [userStart, userStart + 10], [0, 1]);
  const userScale = spring({ frame: frame - userStart, fps, config: { damping: 12, stiffness: 100 } });
  
  const think1Opacity = lerp(frame, [think1Start, think1Start + 5], [0, 1]);
  const term1Opacity = lerp(frame, [term1Start, term1Start + 10], [0, 1]);
  const term1Scale = spring({ frame: frame - term1Start, fps, config: { damping: 12, stiffness: 100 } });
  
  const understandOpacity = lerp(frame, [understandStart, understandStart + 5], [0, 1]);
  const think2Opacity = lerp(frame, [think2Start, think2Start + 5], [0, 1]);
  
  const term2Opacity = lerp(frame, [term2Start, term2Start + 10], [0, 1]);
  const term2Scale = spring({ frame: frame - term2Start, fps, config: { damping: 12, stiffness: 100 } });

  const iconOpacity = lerp(frame, [20, 40], [0, 0.04]);

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 背景: AIアイコン */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <AIIcon opacity={iconOpacity} />
      </div>

      {/* チャットコンテナ */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 750,
        }}
      >
        {/* User bubble (右寄せ) */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 20,
            opacity: userOpacity,
            transform: `scale(${userScale})`,
            transformOrigin: "right center",
          }}
        >
          <div
            style={{
              background: C.primary,
              color: C.black,
              padding: "12px 18px",
              borderRadius: "18px 18px 4px 18px",
              fontFamily: FONTS.inter,
              fontSize: 16,
              fontWeight: 500,
              maxWidth: "70%",
            }}
          >
            List my Drive files
          </div>
        </div>

        {/* Agent思考1 (左寄せ) */}
        <div
          style={{
            opacity: think1Opacity,
            marginBottom: 14,
            fontFamily: FONTS.inter,
            fontSize: 16,
            lineHeight: 1.6,
            paddingLeft: 8,
          }}
        >
          <StreamText
            text="Hmm, let me see what I can use..."
            startFrame={think1Start}
            charsPerFrame={1.2}
          />
        </div>

        {/* ターミナル help (左寄せ) */}
        <div
          style={{
            opacity: term1Opacity,
            transform: `scale(${term1Scale})`,
            transformOrigin: "top left",
            marginBottom: 14,
            background: C.terminal.bg,
            borderRadius: 8,
            border: `1px solid ${C.terminal.border}`,
            overflow: "hidden",
            maxWidth: "85%",
          }}
        >
          <div style={{ padding: 14, fontFamily: FONTS.mono, fontSize: 13, lineHeight: 1.6 }}>
            <div>
              <span style={{ color: C.primary }}>$</span>
              <span style={{ color: C.white }}> drive --help</span>
            </div>
            <div style={{ opacity: lerp(frame, [helpShow, helpShow + 8], [0, 1]), color: C.gray[500], marginTop: 6 }}>
              Commands: list, upload, download, share<br />
              Options: --pageSize, --folderId
            </div>
          </div>
        </div>

        {/* Got it (左寄せ) */}
        <div
          style={{
            opacity: understandOpacity,
            marginBottom: 14,
            fontFamily: FONTS.inter,
            fontSize: 16,
            lineHeight: 1.6,
            paddingLeft: 8,
          }}
        >
          <StreamText
            text="Got it!"
            startFrame={understandStart}
            charsPerFrame={2}
          />
        </div>

        {/* Agent思考2 (左寄せ) */}
        <div
          style={{
            opacity: think2Opacity,
            marginBottom: 14,
            fontFamily: FONTS.inter,
            fontSize: 16,
            lineHeight: 1.6,
            paddingLeft: 8,
          }}
        >
          <StreamText
            text="I'll use --pageSize to limit results."
            startFrame={think2Start}
            charsPerFrame={1.2}
          />
        </div>

        {/* ターミナル実行 (左寄せ) */}
        <div
          style={{
            opacity: term2Opacity,
            transform: `scale(${term2Scale})`,
            transformOrigin: "top left",
            background: C.terminal.bg,
            borderRadius: 8,
            border: `1px solid ${C.terminal.border}`,
            overflow: "hidden",
            maxWidth: "85%",
          }}
        >
          <div style={{ padding: 14, fontFamily: FONTS.mono, fontSize: 13, lineHeight: 1.6 }}>
            <div>
              <span style={{ color: C.primary }}>$</span>
              <span style={{ color: C.white }}> drive list --pageSize 10</span>
            </div>
            <div style={{ opacity: lerp(frame, [resultShow, resultShow + 8], [0, 1]), color: C.success, marginTop: 6 }}>
              ✓ Retrieved 10 files
            </div>
          </div>
        </div>
      </div>

      {/* 左上: タイトル */}
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 50,
          opacity: lerp(frame, [0, 10], [0, 1]),
        }}
      >
        <div style={{ fontFamily: FONTS.poppins, fontSize: 28, fontWeight: 600, color: C.white }}>
          Agents understand CLI
        </div>
      </div>
    </AbsoluteFill>
  );
};
