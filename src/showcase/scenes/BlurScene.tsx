/**
 * BlurScene - ブラー切り替えローラー
 * 参考: Roller_Blur
 */

import { AbsoluteFill, useCurrentFrame } from "remotion";
import { font, lerp } from "../constants";

const words = ["Creative", "Innovative", "Powerful", "Elegant"];

export const BlurScene: React.FC = () => {
  const frame = useCurrentFrame();

  const cycleDuration = 15;
  const finalIndex = words.length - 1;

  const currentIndex = Math.min(Math.floor(frame / cycleDuration), finalIndex);
  const cycleT = currentIndex >= finalIndex ? cycleDuration : frame % cycleDuration;

  const enterBlur = lerp(cycleT, [0, 5], [20, 0]);
  const exitBlur = currentIndex >= finalIndex ? 0 : lerp(cycleT, [cycleDuration - 5, cycleDuration], [0, 20]);
  const blur = Math.max(enterBlur, exitBlur);

  const enterOpacity = lerp(cycleT, [0, 5], [0, 1]);
  const exitOpacity = currentIndex >= finalIndex ? 1 : lerp(cycleT, [cycleDuration - 5, cycleDuration], [1, 0]);
  const opacity = Math.min(enterOpacity, exitOpacity);

  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 20,
            fontWeight: 500,
            color: "#999999",
            letterSpacing: 4,
            marginBottom: 20,
          }}
        >
          SOLUTIONS THAT ARE
        </div>

        {/* ブラーローラー */}
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: 800,
            color: "#1a1a1a",
            filter: `blur(${blur}px)`,
            opacity,
          }}
        >
          {words[currentIndex]}
        </div>
      </div>
    </AbsoluteFill>
  );
};
