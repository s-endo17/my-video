/**
 * EndingScene - エンディング
 */

import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { font, C } from "../constants";

export const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(textSpring, [0, 1], [0.8, 1]);
  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${C.black} 0%, #1a1a2e 50%, ${C.black} 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          textAlign: "center",
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 64,
            fontWeight: 700,
            color: C.white,
            letterSpacing: "0.05em",
            textShadow: `0 0 40px ${C.accent}80`,
          }}
        >
          remotion-scenes
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 28,
            color: "rgba(255, 255, 255, 0.6)",
            marginTop: 24,
            opacity: subtitleOpacity,
            letterSpacing: "0.1em",
          }}
        >
          201+ Professional Motion Scenes
        </div>
      </div>
    </AbsoluteFill>
  );
};
