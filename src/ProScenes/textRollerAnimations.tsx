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

// ===================
// 13. スロットリビール - ゆっくり→高速→減速→キャッチコピー
// ===================
export const Roller_SlotReveal: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  // ワードリスト（最後がキャッチコピー）
  const words = [
    "Innovation",
    "Technology",
    "Solutions",
    "Excellence",
    "Performance",
    "Quality",
    "Future",
    "Transform",
    "Elevate",
    "Your Business", // 最終キャッチコピー
  ];

  const wordHeight = 90;
  // totalDuration = 90 (3秒)

  // フェーズ分け
  // Phase 1: ゆっくりスタート (0-20f)
  // Phase 2: 加速 (20-40f)
  // Phase 3: 高速回転 (40-60f)
  // Phase 4: 減速 (60-80f)
  // Phase 5: 停止・強調 (80-90f)

  const t = frame - startDelay;

  let scrollSpeed = 0;
  let currentScroll = 0;

  if (t < 0) {
    currentScroll = 0;
  } else if (t < 20) {
    // Phase 1: ゆっくり (0.5 word/sec)
    scrollSpeed = 0.3;
    currentScroll = t * scrollSpeed;
  } else if (t < 40) {
    // Phase 2: 加速
    const phase1End = 20 * 0.3;
    const accelT = t - 20;
    scrollSpeed = 0.3 + accelT * 0.1; // 加速
    currentScroll = phase1End + (0.3 * accelT + 0.05 * accelT * accelT);
  } else if (t < 60) {
    // Phase 3: 高速回転
    const phase1End = 20 * 0.3;
    const phase2End = phase1End + (0.3 * 20 + 0.05 * 20 * 20);
    const fastT = t - 40;
    scrollSpeed = 2.5;
    currentScroll = phase2End + fastT * scrollSpeed;
  } else if (t < 80) {
    // Phase 4: 減速
    const phase1End = 20 * 0.3;
    const phase2End = phase1End + (0.3 * 20 + 0.05 * 20 * 20);
    const phase3End = phase2End + 20 * 2.5;
    const slowT = t - 60;
    // イージングで減速
    const decel = Easing.out(Easing.cubic)(slowT / 20);
    // 最終位置に向かって減速
    const targetScroll = (words.length - 1) * wordHeight;
    currentScroll = phase3End + (targetScroll - phase3End) * decel;
  } else {
    // Phase 5: 停止
    currentScroll = (words.length - 1) * wordHeight;
  }

  // バウンス効果（停止時）
  const bounceProgress =
    t >= 80
      ? spring({
          frame: t - 80,
          fps: 30,
          config: { damping: 8, stiffness: 200 },
        })
      : 1;

  const finalScale = t >= 80 ? 1 + (1 - bounceProgress) * 0.1 : 1;

  // 現在表示中のワードインデックス
  const displayIndex = Math.min(
    Math.floor(currentScroll / wordHeight),
    words.length - 1
  );
  const offset = currentScroll % wordHeight;

  // 停止後のグロー効果
  const glowIntensity = t >= 85 ? lerp(t, [85, 90], [0, 1], EASE.out) : 0;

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
        {/* 固定テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 300,
            color: "#666666",
            marginBottom: 20,
            opacity: lerp(t, [0, 20], [0, 1]),
          }}
        >
          We
        </div>

        {/* ローラー部分 */}
        <div
          style={{
            height: wordHeight,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* 上部グラデーション */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 20,
              background: "linear-gradient(#0a0a0a, transparent)",
              zIndex: 1,
            }}
          />
          {/* 下部グラデーション */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 20,
              background: "linear-gradient(transparent, #0a0a0a)",
              zIndex: 1,
            }}
          />

          {/* 現在のワード */}
          <div
            style={{
              fontFamily: font,
              fontSize: 64,
              fontWeight: 700,
              color: displayIndex === words.length - 1 ? "#6366f1" : "#ffffff",
              height: wordHeight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateY(${offset}px) scale(${finalScale})`,
              textShadow:
                glowIntensity > 0
                  ? `0 0 ${20 * glowIntensity}px rgba(99, 102, 241, ${glowIntensity})`
                  : "none",
            }}
          >
            {words[displayIndex]}
          </div>

          {/* 次のワード（上から見える） */}
          {displayIndex < words.length - 1 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                fontFamily: font,
                fontSize: 64,
                fontWeight: 700,
                color: "#ffffff",
                height: wordHeight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `translateY(${offset - wordHeight}px)`,
              }}
            >
              {words[displayIndex + 1]}
            </div>
          )}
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
          color: "#444444",
          letterSpacing: 2,
        }}
      >
        SLOT REVEAL
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 14. ドラマチックストップ - 一度止まりそうになってまた回る
// ===================
export const Roller_DramaticStop: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = [
    "Good",
    "Better",
    "Great",
    "Amazing",
    "LEGENDARY", // 最終
  ];

  const wordHeight = 100;
  const t = frame - startDelay;

  // フェーズ
  // 0-15: ゆっくり回転
  // 15-25: 一度止まりそうに（fake stop）
  // 25-30: 少し戻る
  // 30-50: 高速回転
  // 50-70: 減速
  // 70+: 最終停止

  let targetIndex = 0;

  if (t < 15) {
    targetIndex = t * 0.1; // ゆっくり
  } else if (t < 25) {
    // 一度止まりそう（インデックス2付近で躊躇）
    targetIndex = 1.5 + (t - 15) * 0.05;
  } else if (t < 30) {
    // 少し戻る！（fake out）
    targetIndex = 2 - (t - 25) * 0.2;
  } else if (t < 50) {
    // 高速回転
    targetIndex = 1 + (t - 30) * 0.15;
  } else if (t < 70) {
    // 減速して最終位置へ
    const progress = Easing.out(Easing.cubic)((t - 50) / 20);
    targetIndex = 4 * progress + (1 + 20 * 0.15) * (1 - progress);
  } else {
    targetIndex = 4;
  }

  // スプリングで滑らかに
  const smoothIndex = spring({
    frame: Math.floor(targetIndex * 10),
    fps,
    config: { damping: 20, stiffness: 300 },
  }) * targetIndex;

  // 最終停止時の強調
  const isFinal = t >= 70;
  const finalProgress = isFinal
    ? spring({
        frame: t - 70,
        fps,
        config: { damping: 8, stiffness: 150 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ background: "#1a1a2e" }}>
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
            color: "#888888",
            marginBottom: 15,
            opacity: lerp(t, [0, 15], [0, 1]),
          }}
        >
          Not just good, but...
        </div>

        {/* ローラー */}
        <div
          style={{
            height: wordHeight,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {words.map((word, i) => {
            const y = (i - smoothIndex) * wordHeight;
            if (Math.abs(y) > wordHeight * 2) return null;

            const isFinalWord = i === words.length - 1 && isFinal;

            return (
              <div
                key={`dramatic-${word}`}
                style={{
                  position: i === 0 ? "relative" : "absolute",
                  top: i === 0 ? 0 : 0,
                  left: 0,
                  right: 0,
                  fontFamily: font,
                  fontSize: isFinalWord ? 72 : 64,
                  fontWeight: isFinalWord ? 900 : 600,
                  color: isFinalWord ? "#ffd700" : "#ffffff",
                  height: wordHeight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `translateY(${y}px) scale(${isFinalWord ? 1 + finalProgress * 0.1 : 1})`,
                  textShadow: isFinalWord
                    ? `0 0 ${30 * finalProgress}px rgba(255, 215, 0, 0.8)`
                    : "none",
                }}
              >
                {word}
              </div>
            );
          })}
        </div>

        {/* サイドライン装飾 */}
        {isFinal && (
          <>
            <div
              style={{
                position: "absolute",
                left: -100,
                top: "50%",
                width: 60 * finalProgress,
                height: 3,
                background: "#ffd700",
                transform: "translateY(-50%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -100,
                top: "50%",
                width: 60 * finalProgress,
                height: 3,
                background: "#ffd700",
                transform: "translateY(-50%)",
              }}
            />
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 15. マルチスロット - 複数列が順番に止まる
// ===================
export const Roller_MultiSlot: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3列のスロット
  const slots = [
    { words: ["Make", "Build", "Create", "Design", "CREATE"], stopFrame: 50 },
    { words: ["the", "a", "your", "THE"], stopFrame: 65 },
    { words: ["magic", "future", "dream", "FUTURE"], stopFrame: 80 },
  ];

  const t = frame - startDelay;

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: 30,
          alignItems: "center",
        }}
      >
        {slots.map((slot, slotIndex) => {
          const isSpinning = t < slot.stopFrame;
          const stopProgress = !isSpinning
            ? spring({
                frame: t - slot.stopFrame,
                fps,
                config: { damping: 12, stiffness: 200 },
              })
            : 0;

          // スピン中の位置計算
          let displayIndex = 0;
          if (isSpinning) {
            // 加速→高速
            const speed = Math.min(t * 0.1, 3);
            displayIndex = (t * speed * 0.5) % slot.words.length;
          } else {
            // 最後のワードで停止
            displayIndex = slot.words.length - 1;
          }

          const currentWord = slot.words[Math.floor(displayIndex)];
          const isFinal = !isSpinning && displayIndex === slot.words.length - 1;

          return (
            <div
              key={`slot-col-${slot.stopFrame}`}
              style={{
                height: 80,
                minWidth: 150,
                overflow: "hidden",
                background: "#1a1a1a",
                borderRadius: 8,
                border: isFinal ? "2px solid #6366f1" : "2px solid #333333",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "border-color 0.3s",
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontSize: isFinal ? 36 : 32,
                  fontWeight: isFinal ? 700 : 500,
                  color: isFinal ? "#6366f1" : "#ffffff",
                  transform: isSpinning
                    ? `translateY(${Math.sin(t * 0.5 + slotIndex) * 5}px)`
                    : `scale(${1 + stopProgress * 0.05})`,
                  filter: isSpinning ? "blur(2px)" : "none",
                }}
              >
                {currentWord}
              </div>
            </div>
          );
        })}
      </div>

      {/* 完成時のフラッシュ */}
      {t >= 85 && (
        <AbsoluteFill
          style={{
            background: "#ffffff",
            opacity: lerp(t, [85, 90], [0.3, 0], EASE.out),
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 100,
          transform: "translateX(-50%)",
          fontFamily: font,
          fontSize: 14,
          color: "#666666",
          letterSpacing: 3,
          opacity: t >= 85 ? lerp(t, [85, 90], [0, 1]) : 0,
        }}
      >
        MULTI-SLOT REVEAL
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 16. カウントダウンリビール
// ===================
export const Roller_Countdown: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["5", "4", "3", "2", "1", "LAUNCH"];
  const t = frame - startDelay;

  // 各数字15フレーム、最後のLAUNCHは長め
  const framePerWord = 15;
  const rawIndex = Math.floor(t / framePerWord);
  const currentIndex = Math.min(rawIndex, words.length - 1);
  const isLaunch = currentIndex === words.length - 1;

  const wordProgress = spring({
    frame: t % framePerWord,
    fps,
    config: { damping: 12, stiffness: 300 },
  });

  const launchProgress = isLaunch
    ? spring({
        frame: t - (words.length - 1) * framePerWord,
        fps,
        config: { damping: 8, stiffness: 150 },
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        background: isLaunch
          ? `radial-gradient(circle, #1a1a2e 0%, #0a0a0a 100%)`
          : "#0a0a0a",
      }}
    >
      {/* カウントダウン数字 */}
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
            fontSize: isLaunch ? 100 : 200,
            fontWeight: 900,
            color: isLaunch ? "#ff6b6b" : "#ffffff",
            transform: isLaunch
              ? `scale(${1 + launchProgress * 0.2})`
              : `scale(${wordProgress})`,
            opacity: isLaunch ? 1 : wordProgress,
            textShadow: isLaunch
              ? `0 0 ${50 * launchProgress}px rgba(255, 107, 107, 0.8)`
              : "none",
          }}
        >
          {words[currentIndex]}
        </div>

        {/* サブテキスト */}
        {isLaunch && (
          <div
            style={{
              fontFamily: font,
              fontSize: 20,
              color: "#888888",
              marginTop: 20,
              opacity: launchProgress,
              letterSpacing: 5,
            }}
          >
            YOUR JOURNEY BEGINS
          </div>
        )}
      </div>

      {/* パーティクル（LAUNCH時） */}
      {isLaunch &&
        Array.from({ length: 20 }).map((_, i) => {
          const angle = (i / 20) * Math.PI * 2;
          const distance = 100 + launchProgress * 200;
          const x = Math.cos(angle) * distance;
          const y = Math.sin(angle) * distance;

          return (
            <div
              key={`countdown-particle-${Math.cos(angle).toFixed(2)}-${Math.sin(angle).toFixed(2)}`}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#ff6b6b",
                transform: `translate(${x}px, ${y}px)`,
                opacity: 1 - launchProgress,
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};
