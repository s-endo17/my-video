/**
 * Text Roller Animations - テキストローラー/スロット系アニメーション
 *
 * 一部のテキストが切り替わっていくパターン
 * 例: "New [Feature]" → "New [Product]" → "New [Design]"
 */

import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

const { fontFamily: font } = loadInter();

const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
  bounce: Easing.bezier(0.34, 1.56, 0.64, 1),
};

const lerp = (
  frame: number,
  range: [number, number],
  output: [number, number],
  easing?: (t: number) => number
) =>
  interpolate(frame, range, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// ===================
// 1. 高速縦ロール（スロットマシン風）
// ===================
export const Roller_SlotMachine: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Feature", "Product", "Design", "Future"];
  const wordHeight = 80;
  const cycleDuration = 25; // 各単語の表示時間

  // 現在の単語インデックス
  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  // スロット回転アニメーション
  const spinProgress = spring({
    frame: (frame - startDelay) % cycleDuration,
    fps,
    config: { damping: 15, stiffness: 300 },
  });

  const offsetY = (1 - spinProgress) * wordHeight;

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* 固定テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 64,
            fontWeight: 300,
            color: "#ffffff",
          }}
        >
          New
        </div>

        {/* ローラー部分 */}
        <div
          style={{
            height: wordHeight,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* 現在の単語 */}
          <div
            style={{
              fontFamily: font,
              fontSize: 64,
              fontWeight: 700,
              color: "#6366f1",
              height: wordHeight,
              display: "flex",
              alignItems: "center",
              transform: `translateY(${offsetY}px)`,
            }}
          >
            {words[currentIndex]}
          </div>

          {/* 次の単語（上から来る） */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              fontFamily: font,
              fontSize: 64,
              fontWeight: 700,
              color: "#6366f1",
              height: wordHeight,
              display: "flex",
              alignItems: "center",
              transform: `translateY(${offsetY - wordHeight}px)`,
            }}
          >
            {words[(currentIndex + 1) % words.length]}
          </div>
        </div>
      </div>

      {/* ラベル */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 60,
          fontFamily: font,
          fontSize: 12,
          color: "#666666",
          letterSpacing: 2,
        }}
      >
        SLOT MACHINE ROLL
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 2. フリップ（カードめくり風）
// ===================
export const Roller_Flip: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Ideas", "Dreams", "Goals", "Reality"];
  const cycleDuration = 30;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;
  const nextIndex = (currentIndex + 1) % words.length;

  const flipProgress = spring({
    frame: (frame - startDelay) % cycleDuration,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  // 90度を境に表示を切り替え
  const rotation = flipProgress * 180;
  const showNext = rotation > 90;

  return (
    <AbsoluteFill style={{ background: "#fafafa" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        {/* 固定テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 400,
            color: "#666666",
            marginBottom: 10,
          }}
        >
          Turn your
        </div>

        {/* フリップ部分 */}
        <div
          style={{
            perspective: "1000px",
            height: 80,
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 72,
              fontWeight: 800,
              color: "#1a1a1a",
              transform: `rotateX(${showNext ? 180 - rotation : -rotation}deg)`,
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            {showNext ? words[nextIndex] : words[currentIndex]}
          </div>
        </div>

        {/* 固定テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 400,
            color: "#666666",
            marginTop: 10,
          }}
        >
          into success
        </div>
      </div>

      {/* ラベル */}
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 60,
          fontFamily: font,
          fontSize: 12,
          color: "#999999",
          letterSpacing: 2,
        }}
      >
        FLIP TRANSITION
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 3. フェードスライド（上からフェードイン）
// ===================
export const Roller_FadeSlide: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Faster", "Smarter", "Better", "Stronger"];
  const cycleDuration = 28;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  const progress = spring({
    frame: (frame - startDelay) % cycleDuration,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  // Exit animation
  const exitProgress = lerp(
    (frame - startDelay) % cycleDuration,
    [cycleDuration - 8, cycleDuration],
    [0, 1],
    EASE.smooth
  );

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
        {/* 固定テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 300,
            color: "#888888",
            marginBottom: 5,
          }}
        >
          Work
        </div>

        {/* ローラー部分 */}
        <div
          style={{
            height: 80,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 72,
              fontWeight: 800,
              color: "#ffffff",
              transform: `translateY(${(1 - progress) * 40 - exitProgress * 40}px)`,
              opacity: progress * (1 - exitProgress),
            }}
          >
            {words[currentIndex]}
          </div>
        </div>

        {/* アンダーライン */}
        <div
          style={{
            width: 100,
            height: 4,
            background: "#6366f1",
            marginTop: 20,
            transform: `scaleX(${progress})`,
            transformOrigin: "left",
          }}
        />
      </div>

      {/* 右側の装飾 */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: font,
          fontSize: 200,
          fontWeight: 100,
          color: "#1a1a1a",
        }}
      >
        {String(currentIndex + 1).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 4. ブラー切り替え
// ===================
export const Roller_Blur: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const words = ["Creative", "Innovative", "Powerful", "Elegant"];
  const cycleDuration = 30;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  const cycleFrame = (frame - startDelay) % cycleDuration;

  // ブラーと不透明度の計算
  const enterBlur = lerp(cycleFrame, [0, 10], [20, 0], EASE.out);
  const exitBlur = lerp(cycleFrame, [cycleDuration - 10, cycleDuration], [0, 20], EASE.smooth);
  const blur = Math.max(enterBlur, exitBlur);

  const enterOpacity = lerp(cycleFrame, [0, 10], [0, 1], EASE.out);
  const exitOpacity = lerp(cycleFrame, [cycleDuration - 10, cycleDuration], [1, 0], EASE.smooth);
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

// ===================
// 5. スケールバウンス
// ===================
export const Roller_ScaleBounce: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Build", "Ship", "Scale", "Grow"];
  const cycleDuration = 25;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  const enterProgress = spring({
    frame: (frame - startDelay) % cycleDuration,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  const exitProgress = lerp(
    (frame - startDelay) % cycleDuration,
    [cycleDuration - 6, cycleDuration],
    [1, 0],
    EASE.smooth
  );

  const scale = enterProgress * exitProgress;

  return (
    <AbsoluteFill style={{ background: "#6366f1" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "baseline",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 60,
            fontWeight: 300,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          Let&apos;s
        </div>

        {/* スケールローラー */}
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: 800,
            color: "#ffffff",
            transform: `scale(${scale})`,
            transformOrigin: "left bottom",
          }}
        >
          {words[currentIndex]}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 6. グリッチ切り替え
// ===================
export const Roller_Glitch: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const words = ["HACK", "CODE", "SHIP", "WIN"];
  const cycleDuration = 30;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  const cycleFrame = (frame - startDelay) % cycleDuration;

  // グリッチ効果（切り替え時のみ）
  const isGlitching = cycleFrame < 8;
  const glitchIntensity = isGlitching ? Math.sin(cycleFrame * 2) * 5 : 0;

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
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
            fontSize: 24,
            fontWeight: 400,
            color: "#666666",
            marginBottom: 15,
          }}
        >
          READY TO
        </div>

        {/* グリッチローラー */}
        <div style={{ position: "relative" }}>
          {/* シアンレイヤー */}
          {isGlitching && (
            <div
              style={{
                position: "absolute",
                fontFamily: font,
                fontSize: 100,
                fontWeight: 900,
                color: "#00ffff",
                opacity: 0.7,
                transform: `translateX(${glitchIntensity}px)`,
                clipPath: "inset(0 0 50% 0)",
              }}
            >
              {words[currentIndex]}
            </div>
          )}
          {/* マゼンタレイヤー */}
          {isGlitching && (
            <div
              style={{
                position: "absolute",
                fontFamily: font,
                fontSize: 100,
                fontWeight: 900,
                color: "#ff00ff",
                opacity: 0.7,
                transform: `translateX(${-glitchIntensity}px)`,
                clipPath: "inset(50% 0 0 0)",
              }}
            >
              {words[currentIndex]}
            </div>
          )}
          {/* メインテキスト */}
          <div
            style={{
              fontFamily: font,
              fontSize: 100,
              fontWeight: 900,
              color: "#ffffff",
            }}
          >
            {words[currentIndex]}
          </div>
        </div>
      </div>

      {/* スキャンライン */}
      {isGlitching && (
        <AbsoluteFill
          style={{
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.03) 2px,
              rgba(255,255,255,0.03) 4px
            )`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// ===================
// 7. 波形スライド
// ===================
export const Roller_Wave: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const words = ["Design", "Develop", "Deploy", "Delight"];
  const cycleDuration = 28;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;
  const currentWord = words[currentIndex];

  const cycleFrame = (frame - startDelay) % cycleDuration;

  return (
    <AbsoluteFill style={{ background: "#1a1a2e" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          gap: 15,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 56,
            fontWeight: 300,
            color: "#666666",
          }}
        >
          We
        </div>

        {/* 波形ローラー */}
        <div style={{ display: "flex" }}>
          {currentWord.split("").map((char, i) => {
            // 各文字に波のような遅延
            const charDelay = i * 2;
            const enterY = lerp(cycleFrame - charDelay, [0, 10], [30, 0], EASE.out);
            const enterOpacity = lerp(cycleFrame - charDelay, [0, 10], [0, 1], EASE.out);

            const exitStart = cycleDuration - 10 + i * 1;
            const exitY = lerp(cycleFrame, [exitStart, cycleDuration], [0, -30], EASE.smooth);
            const exitOpacity = lerp(cycleFrame, [exitStart, cycleDuration], [1, 0], EASE.smooth);

            const y = cycleFrame < cycleDuration - 10 ? enterY : exitY;
            const opacity = cycleFrame < cycleDuration - 10 ? enterOpacity : exitOpacity;

            return (
              <div
                key={`wave-${currentIndex}-${i}-${char}`}
                style={{
                  fontFamily: font,
                  fontSize: 56,
                  fontWeight: 700,
                  color: "#8b5cf6",
                  transform: `translateY(${y}px)`,
                  opacity,
                }}
              >
                {char}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 8. タイプライター置換
// ===================
export const Roller_Typewriter: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const words = ["amazing", "stunning", "powerful", "seamless"];
  const cycleDuration = 35;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;
  const currentWord = words[currentIndex];

  const cycleFrame = (frame - startDelay) % cycleDuration;

  // 削除フェーズ → 入力フェーズ
  const deleteEnd = 12;
  const typeStart = 15;

  let displayText = "";
  let showCursor = true;

  if (cycleFrame < deleteEnd) {
    // 削除中
    const prevWord = words[(currentIndex - 1 + words.length) % words.length];
    const charsToShow = Math.max(0, prevWord.length - Math.floor(cycleFrame * 1.2));
    displayText = prevWord.slice(0, charsToShow);
  } else if (cycleFrame >= typeStart) {
    // 入力中
    const charsTyped = Math.min(
      currentWord.length,
      Math.floor((cycleFrame - typeStart) * 0.8)
    );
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

// ===================
// 9. 流体モーフィング
// ===================
export const Roller_Liquid: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const words = ["FLOW", "FORM", "FLUX", "FUSE"];
  const cycleDuration = 32;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;
  const nextIndex = (currentIndex + 1) % words.length;

  const cycleFrame = (frame - startDelay) % cycleDuration;

  // 流体効果
  const morphStart = cycleDuration - 12;
  const isMorphing = cycleFrame >= morphStart;

  const morphProgress = isMorphing
    ? lerp(cycleFrame, [morphStart, cycleDuration], [0, 1], EASE.smooth)
    : 0;

  // SVGフィルター用の乱れ
  const turbulence = isMorphing ? 0.02 + morphProgress * 0.05 : 0;
  const filterId = `liquidFilter-${startDelay}`;

  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      {/* SVGフィルター定義 */}
      <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency={turbulence}
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={isMorphing ? 30 * morphProgress : 0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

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
            fontSize: 18,
            fontWeight: 500,
            color: "#888888",
            letterSpacing: 6,
            marginBottom: 20,
          }}
        >
          IN CONSTANT
        </div>

        {/* 流体テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 120,
            fontWeight: 900,
            color: "#1a1a1a",
            filter: isMorphing ? `url(#${filterId})` : "none",
            opacity: 1 - morphProgress * 0.5,
          }}
        >
          {words[currentIndex]}
        </div>

        {/* 次のテキスト（フェードイン） */}
        {isMorphing && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              fontFamily: font,
              fontSize: 120,
              fontWeight: 900,
              color: "#1a1a1a",
              opacity: morphProgress,
            }}
          >
            {words[nextIndex]}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 10. 縦スクロール（リスト風）
// ===================
export const Roller_VerticalList: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Speed", "Quality", "Value", "Trust"];
  const itemHeight = 70;
  const cycleDuration = 25;

  const scrollProgress = spring({
    frame: frame - startDelay,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  // 連続スクロール
  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  const cycleProgress = spring({
    frame: (frame - startDelay) % cycleDuration,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const scrollY = currentIndex * itemHeight + cycleProgress * itemHeight;

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      <div
        style={{
          position: "absolute",
          left: 100,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 300,
            color: "#666666",
          }}
        >
          We deliver
        </div>

        {/* スクロールウィンドウ */}
        <div
          style={{
            height: itemHeight,
            overflow: "hidden",
            position: "relative",
            opacity: scrollProgress,
          }}
        >
          {/* マスク（上下グラデーション） */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 15,
              background: "linear-gradient(#0a0a0a, transparent)",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 15,
              background: "linear-gradient(transparent, #0a0a0a)",
              zIndex: 1,
            }}
          />

          {/* スクロールリスト */}
          <div
            style={{
              transform: `translateY(-${scrollY}px)`,
            }}
          >
            {[...words, ...words, ...words].map((word, i) => (
              <div
                key={`list-${i}-${word}`}
                style={{
                  height: itemHeight,
                  display: "flex",
                  alignItems: "center",
                  fontFamily: font,
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#ec4899",
                }}
              >
                {word}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 11. 回転ドラム
// ===================
export const Roller_Drum: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Today", "Tomorrow", "Forever", "Always"];
  const cycleDuration = 28;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;

  const rotationProgress = spring({
    frame: (frame - startDelay) % cycleDuration,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const anglePerItem = 90; // 各アイテム間の角度
  const baseRotation = currentIndex * anglePerItem + rotationProgress * anglePerItem;

  return (
    <AbsoluteFill style={{ background: "#1a1a1a" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 300,
            color: "#888888",
          }}
        >
          Start
        </div>

        {/* 3Dドラム */}
        <div
          style={{
            perspective: "500px",
            height: 80,
            width: 300,
          }}
        >
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(-${baseRotation}deg)`,
              height: "100%",
              position: "relative",
            }}
          >
            {words.map((word, i) => {
              const angle = i * anglePerItem;
              const zOffset = 100;

              return (
                <div
                  key={`drum-${word}`}
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: 80,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: font,
                    fontSize: 56,
                    fontWeight: 700,
                    color: "#14b8a6",
                    transform: `rotateX(${angle}deg) translateZ(${zOffset}px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 12. マスクスライド
// ===================
export const Roller_MaskSlide: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const words = ["INSPIRE", "IMAGINE", "INNOVATE", "IMPACT"];
  const cycleDuration = 30;

  const rawIndex = (frame - startDelay) / cycleDuration;
  const currentIndex = Math.floor(rawIndex) % words.length;
  const nextIndex = (currentIndex + 1) % words.length;

  const cycleFrame = (frame - startDelay) % cycleDuration;

  // マスクの位置（右から左へ）
  const maskProgress = lerp(cycleFrame, [cycleDuration - 15, cycleDuration], [0, 100], EASE.smooth);
  const isTransitioning = cycleFrame >= cycleDuration - 15;

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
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
            fontSize: 16,
            fontWeight: 500,
            color: "#666666",
            letterSpacing: 4,
            marginBottom: 20,
          }}
        >
          TIME TO
        </div>

        {/* マスクスライドコンテナ */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          {/* 現在のテキスト */}
          <div
            style={{
              fontFamily: font,
              fontSize: 100,
              fontWeight: 900,
              color: "#ffffff",
              clipPath: isTransitioning
                ? `inset(0 ${maskProgress}% 0 0)`
                : "none",
            }}
          >
            {words[currentIndex]}
          </div>

          {/* 次のテキスト（マスクで徐々に表示） */}
          {isTransitioning && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                fontFamily: font,
                fontSize: 100,
                fontWeight: 900,
                color: "#6366f1",
                clipPath: `inset(0 0 0 ${100 - maskProgress}%)`,
              }}
            >
              {words[nextIndex]}
            </div>
          )}
        </div>

        {/* プログレスバー */}
        <div
          style={{
            width: 200,
            height: 2,
            background: "#333333",
            margin: "30px auto 0",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${(cycleFrame / cycleDuration) * 100}%`,
              height: "100%",
              background: "#6366f1",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
