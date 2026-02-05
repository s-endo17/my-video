/**
 * FeaturesScene - remotion-scenesの特徴紹介（4カラム）
 * 参考: Layout_MultiColumn
 */

import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { font, C, lerp } from "../constants";

const features = [
  { number: "01", title: "Strategy", desc: "Define clear goals and roadmap" },
  { number: "02", title: "Design", desc: "Create beautiful experiences" },
  { number: "03", title: "Develop", desc: "Build with modern technology" },
  { number: "04", title: "Deliver", desc: "Launch and iterate fast" },
];

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = lerp(frame, [0, 20], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.white }}>
      {/* ヘッダー */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 80,
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: C.gray,
            letterSpacing: 4,
            marginBottom: 16,
            textTransform: "uppercase",
          }}
        >
          OUR PROCESS
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 56,
            fontWeight: 700,
            color: C.black,
          }}
        >
          How We Work
        </div>
      </div>

      {/* 4カラム */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 120,
          display: "flex",
          gap: 50,
        }}
      >
        {features.map((feature, i) => {
          const progress = spring({
            frame: frame - 15 - i * 6,
            fps,
            config: { damping: 15, stiffness: 150 },
          });

          return (
            <div
              key={feature.number}
              style={{
                flex: 1,
                borderTop: `3px solid ${C.black}`,
                paddingTop: 30,
                transform: `translateY(${(1 - progress) * 50}px)`,
                opacity: progress,
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontSize: 42,
                  fontWeight: 200,
                  color: "#ccc",
                  marginBottom: 20,
                }}
              >
                {feature.number}
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontSize: 36,
                  fontWeight: 800,
                  color: C.black,
                  marginBottom: 8,
                }}
              >
                {feature.title}
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontSize: 16,
                  color: C.gray,
                  lineHeight: 1.5,
                }}
              >
                {feature.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
