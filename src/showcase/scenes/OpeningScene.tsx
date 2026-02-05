/**
 * OpeningScene - フルスクリーンタイポグラフィ（MAKE IT HAPPEN NOW）
 * 参考: Layout_FullscreenType
 */

import { AbsoluteFill, useCurrentFrame } from "remotion";
import { font, C, lerp } from "../constants";

export const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();

  // 各行のスライドイン（下から上へ）
  const line1Y = lerp(frame, [0, 20], [100, 0]);
  const line2Y = lerp(frame, [6, 26], [100, 0]);
  const line3Y = lerp(frame, [12, 32], [100, 0]);

  // 右下テキストのフェードイン
  const subtitleOpacity = lerp(frame, [40, 60], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.black, overflow: "hidden" }}>
      {/* 行1: MAKE */}
      <div style={{ overflow: "hidden", position: "absolute", left: 60, top: 120 }}>
        <div
          style={{
            fontFamily: font,
            fontSize: 200,
            fontWeight: 900,
            color: C.white,
            letterSpacing: -10,
            lineHeight: 0.85,
            transform: `translateY(${line1Y}%)`,
          }}
        >
          MAKE
        </div>
      </div>

      {/* 行2: IT HAPPEN */}
      <div style={{ overflow: "hidden", position: "absolute", left: 60, top: 310 }}>
        <div
          style={{
            fontFamily: font,
            fontSize: 200,
            fontWeight: 900,
            color: C.white,
            letterSpacing: -10,
            lineHeight: 0.85,
            transform: `translateY(${line2Y}%)`,
          }}
        >
          IT<span style={{ color: C.accent2 }}> HAPPEN</span>
        </div>
      </div>

      {/* 行3: NOW. */}
      <div style={{ overflow: "hidden", position: "absolute", left: 60, top: 500 }}>
        <div
          style={{
            fontFamily: font,
            fontSize: 200,
            fontWeight: 900,
            color: C.accent,
            letterSpacing: -10,
            lineHeight: 0.85,
            transform: `translateY(${line3Y}%)`,
          }}
        >
          NOW.
        </div>
      </div>

      {/* 右下の小テキスト */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 80,
          textAlign: "right",
          opacity: subtitleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: C.gray,
            letterSpacing: 4,
          }}
        >
          START TODAY
        </div>
      </div>
    </AbsoluteFill>
  );
};
