/**
 * TypewriterScene - タイプライター置換ローラー
 * 参考: Roller_Typewriter
 */

import { AbsoluteFill, useCurrentFrame } from "remotion";
import { font } from "../constants";

const words = ["amazing", "stunning", "powerful", "seamless"];

export const TypewriterScene: React.FC = () => {
  const frame = useCurrentFrame();

  const cycleDuration = 15;
  const finalIndex = words.length - 1;

  const currentIndex = Math.min(Math.floor(frame / cycleDuration), finalIndex);
  const currentWord = words[currentIndex];
  const cycleT = currentIndex >= finalIndex ? cycleDuration : frame % cycleDuration;

  const deleteEnd = 5;
  const typeStart = 6;

  let displayText = "";
  let showCursor = true;

  if (currentIndex >= finalIndex) {
    // 最終状態：全文字表示、カーソル点滅
    displayText = currentWord;
    showCursor = Math.floor(frame / 15) % 2 === 0;
  } else if (cycleT < deleteEnd) {
    const prevWord = words[Math.max(0, currentIndex - 1)];
    const charsToShow = Math.max(0, prevWord.length - Math.floor(cycleT * 1.5));
    displayText = prevWord.slice(0, charsToShow);
  } else if (cycleT >= typeStart) {
    const charsTyped = Math.min(currentWord.length, Math.floor((cycleT - typeStart) * 1.2));
    displayText = currentWord.slice(0, charsTyped);
    showCursor = charsTyped < currentWord.length || Math.floor(frame / 8) % 2 === 0;
  }

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      <div
        style={{
          position: "absolute",
          left: 100,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 400,
            color: "#ffffff",
          }}
        >
          Create something{" "}
          <span style={{ color: "#22c55e" }}>
            {displayText}
            {showCursor && (
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: 48,
                  background: "#22c55e",
                  marginLeft: 2,
                  verticalAlign: "middle",
                }}
              />
            )}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
