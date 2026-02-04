/**
 * 機能紹介シーン - シンプルなリスト表示
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

const FEATURES = [
  { title: "Single tool per domain", sub: "100 commands → 1 MCP tool" },
  { title: "Shell-less security", sub: "No injection risk" },
  { title: "Type-safe arguments", sub: "Zod validation built-in" },
];

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* メインコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        {FEATURES.map((feature, i) => {
          const delay = 10 + i * 25;
          const opacity = lerp(frame, [delay, delay + 20], [0, 1]);
          const x = lerp(frame, [delay, delay + 25], [40, 0], EASE.out);

          return (
            <div
              key={feature.title}
              style={{
                marginBottom: i < FEATURES.length - 1 ? 50 : 0,
                opacity,
                transform: `translateX(${x}px)`,
              }}
            >
              {/* タイトル */}
              <div
                style={{
                  fontFamily: FONTS.poppins,
                  fontSize: 42,
                  fontWeight: 600,
                  color: C.white,
                  marginBottom: 8,
                }}
              >
                {feature.title}
              </div>
              {/* サブテキスト */}
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: C.primary,
                }}
              >
                {feature.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* 右側のアクセント */}
      <div
        style={{
          position: "absolute",
          right: 150,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: lerp(frame, [60, 80], [0, 0.15]),
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 200,
            fontWeight: 900,
            color: C.primary,
            lineHeight: 0.85,
          }}
        >
          ACLI
        </div>
      </div>
    </AbsoluteFill>
  );
};
