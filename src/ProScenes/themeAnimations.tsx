/**
 * Theme Animations - デザインテーマ/スタイル集
 *
 * 様々なビジュアルスタイルのテンプレート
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
  random,
} from "remotion";

const { fontFamily: font } = loadInter();

const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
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
// 1. ミニマリスト - 極限のシンプル
// ===================
export const Theme_Minimalist: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const textOpacity = lerp(frame, [startDelay + 20, startDelay + 40], [0, 1]);
  const lineWidth = lerp(frame, [startDelay + 30, startDelay + 60], [0, 100], EASE.out);

  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 150,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 72,
            fontWeight: 300,
            color: "#000000",
            letterSpacing: -2,
            opacity: textOpacity,
          }}
        >
          Less is more.
        </div>
        <div
          style={{
            width: lineWidth,
            height: 1,
            background: "#000000",
            marginTop: 30,
          }}
        />
      </div>

      {/* 右上の小さなアクセント */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 100,
          width: 8,
          height: 8,
          background: "#000000",
          opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// 2. ネオブルタリズム - 太い枠線、原色、影
// ===================
export const Theme_Neobrutalism: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = spring({
    frame: frame - startDelay,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ background: "#fffdf0" }}>
      {/* メインカード */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 150,
          width: 500,
          background: "#ff6b6b",
          border: "4px solid #000000",
          boxShadow: "8px 8px 0 #000000",
          padding: 40,
          transform: `scale(${cardProgress}) rotate(-2deg)`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 900,
            color: "#000000",
            textTransform: "uppercase",
          }}
        >
          Bold &amp;
          <br />
          Brutal
        </div>
      </div>

      {/* サブカード */}
      <div
        style={{
          position: "absolute",
          right: 100,
          bottom: 150,
          width: 300,
          background: "#4ecdc4",
          border: "4px solid #000000",
          boxShadow: "8px 8px 0 #000000",
          padding: 30,
          transform: `translateY(${(1 - cardProgress) * 50}px) rotate(3deg)`,
          opacity: cardProgress,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 20,
            fontWeight: 700,
            color: "#000000",
          }}
        >
          Raw aesthetics with purpose
        </div>
      </div>

      {/* 装飾要素 */}
      <div
        style={{
          position: "absolute",
          right: 200,
          top: 100,
          width: 60,
          height: 60,
          background: "#ffe66d",
          border: "4px solid #000000",
          transform: `rotate(${frame * 2}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// 3. グラスモーフィズム - 半透明、ブラー
// ===================
export const Theme_Glassmorphism: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = spring({
    frame: frame - startDelay - 10,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
      }}
    >
      {/* 背景の装飾円 */}
      <div
        style={{
          position: "absolute",
          left: -100,
          top: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "#ffffff30",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -50,
          bottom: -50,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#ffffff20",
        }}
      />

      {/* グラスカード */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${cardProgress})`,
          width: 500,
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: 24,
          border: "1px solid rgba(255, 255, 255, 0.3)",
          padding: 50,
          opacity: cardProgress,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: "rgba(255, 255, 255, 0.7)",
            letterSpacing: 3,
            marginBottom: 20,
          }}
        >
          GLASSMORPHISM
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 42,
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1.2,
          }}
        >
          Frosted Glass
          <br />
          Effect
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 4. サイバーパンク - ネオン、グリッチ
// ===================
export const Theme_Cyberpunk: React.FC<{
  startDelay?: number;
}> = ({ startDelay: _startDelay = 0 }) => {
  void _startDelay; // 未使用警告を抑制
  const frame = useCurrentFrame();

  const glitchOffset = Math.sin(frame * 0.5) * 3;
  const neonPulse = 0.8 + Math.sin(frame * 0.2) * 0.2;

  return (
    <AbsoluteFill style={{ background: "#0a0a0f" }}>
      {/* グリッドライン */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(#ff00ff10 1px, transparent 1px),
            linear-gradient(90deg, #00ffff10 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          perspective: "500px",
          transform: "rotateX(60deg)",
          transformOrigin: "center 200%",
        }}
      />

      {/* メインテキスト */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: "40%",
          transform: "translateY(-50%)",
        }}
      >
        {/* グリッチレイヤー */}
        <div
          style={{
            position: "absolute",
            fontFamily: font,
            fontSize: 100,
            fontWeight: 900,
            color: "#00ffff",
            opacity: 0.7,
            transform: `translateX(${glitchOffset}px)`,
            clipPath: "inset(0 0 50% 0)",
          }}
        >
          CYBER
        </div>
        <div
          style={{
            position: "absolute",
            fontFamily: font,
            fontSize: 100,
            fontWeight: 900,
            color: "#ff00ff",
            opacity: 0.7,
            transform: `translateX(${-glitchOffset}px)`,
            clipPath: "inset(50% 0 0 0)",
          }}
        >
          CYBER
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 100,
            fontWeight: 900,
            color: "#ffffff",
            textShadow: `
              0 0 10px #ff00ff,
              0 0 20px #ff00ff,
              0 0 40px #ff00ff
            `,
            opacity: neonPulse,
          }}
        >
          CYBER
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 100,
            fontWeight: 900,
            color: "#00ffff",
            textShadow: `
              0 0 10px #00ffff,
              0 0 20px #00ffff,
              0 0 40px #00ffff
            `,
            marginTop: -20,
            opacity: neonPulse,
          }}
        >
          PUNK
        </div>
      </div>

      {/* スキャンライン */}
      <AbsoluteFill
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.1) 2px,
            rgba(0, 0, 0, 0.1) 4px
          )`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// 5. 和風/ジャパニーズ - 余白、縦書き
// ===================
export const Theme_Japanese: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const textOpacity = lerp(frame, [startDelay + 10, startDelay + 30], [0, 1]);
  const lineHeight = lerp(frame, [startDelay + 20, startDelay + 50], [0, 300], EASE.out);

  return (
    <AbsoluteFill style={{ background: "#f5f0e8" }}>
      {/* 縦書きテキスト */}
      <div
        style={{
          position: "absolute",
          right: 150,
          top: 100,
          writingMode: "vertical-rl",
          fontFamily: font,
          fontSize: 60,
          fontWeight: 300,
          color: "#2d2d2d",
          letterSpacing: 15,
          opacity: textOpacity,
        }}
      >
        静寂の美
      </div>

      {/* 横書きサブテキスト */}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 150,
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: "#8b8b8b",
            letterSpacing: 4,
            marginBottom: 15,
          }}
        >
          JAPANESE AESTHETICS
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 28,
            fontWeight: 300,
            color: "#2d2d2d",
          }}
        >
          The beauty of
          <br />
          empty space
        </div>
      </div>

      {/* 縦線装飾 */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 100,
          width: 1,
          height: lineHeight,
          background: "#c4a77d",
        }}
      />

      {/* 円（家紋風） */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 80,
          width: 60,
          height: 60,
          borderRadius: "50%",
          border: "1px solid #c4a77d",
          opacity: lerp(frame, [startDelay + 40, startDelay + 60], [0, 0.5]),
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// 6. レトロ/ヴィンテージ - セピア、ノイズ
// ===================
export const Theme_Retro: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const textProgress = lerp(frame, [startDelay, startDelay + 30], [0, 1], EASE.out);

  return (
    <AbsoluteFill style={{ background: "#f4e9d8" }}>
      {/* ノイズテクスチャ */}
      <AbsoluteFill
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          opacity: 0.1,
          mixBlendMode: "multiply",
        }}
      />

      {/* ビネット */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* メインコンテンツ */}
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
            fontSize: 14,
            color: "#8b7355",
            letterSpacing: 8,
            marginBottom: 20,
            opacity: textProgress,
          }}
        >
          ★ ESTABLISHED 1985 ★
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: 900,
            color: "#3d3027",
            letterSpacing: -2,
            textTransform: "uppercase",
            opacity: textProgress,
            transform: `translateY(${(1 - textProgress) * 30}px)`,
          }}
        >
          Vintage
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 300,
            color: "#6b5a47",
            marginTop: 10,
            fontStyle: "italic",
            opacity: textProgress,
          }}
        >
          Classic Style Never Dies
        </div>

        {/* 装飾線 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            marginTop: 30,
            opacity: textProgress,
          }}
        >
          <div style={{ width: 60, height: 1, background: "#8b7355" }} />
          <div
            style={{
              width: 8,
              height: 8,
              background: "#8b7355",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ width: 60, height: 1, background: "#8b7355" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 7. ラグジュアリー - ゴールド、高級感
// ===================
export const Theme_Luxury: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const textOpacity = lerp(frame, [startDelay + 15, startDelay + 35], [0, 1]);
  const lineWidth = lerp(frame, [startDelay + 25, startDelay + 55], [0, 200], EASE.out);

  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      {/* 金色のライン装飾 */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 80,
          right: 80,
          bottom: 80,
          border: "1px solid #c9a962",
          opacity: 0.3,
        }}
      />

      {/* メインコンテンツ */}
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
            fontSize: 14,
            color: "#c9a962",
            letterSpacing: 10,
            marginBottom: 30,
            opacity: textOpacity,
          }}
        >
          PREMIUM COLLECTION
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 72,
            fontWeight: 200,
            color: "#ffffff",
            letterSpacing: 20,
            textTransform: "uppercase",
            opacity: textOpacity,
          }}
        >
          Luxury
        </div>
        <div
          style={{
            width: lineWidth,
            height: 1,
            background: "linear-gradient(90deg, transparent, #c9a962, transparent)",
            margin: "30px auto",
          }}
        />
        <div
          style={{
            fontFamily: font,
            fontSize: 16,
            color: "#888888",
            letterSpacing: 3,
            opacity: textOpacity,
          }}
        >
          Timeless Elegance
        </div>
      </div>

      {/* コーナー装飾 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          width: 40,
          height: 40,
          borderLeft: "1px solid #c9a962",
          borderTop: "1px solid #c9a962",
          opacity: textOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 60,
          width: 40,
          height: 40,
          borderRight: "1px solid #c9a962",
          borderBottom: "1px solid #c9a962",
          opacity: textOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// 8. ポップ/カラフル - 鮮やかな色
// ===================
export const Theme_Pop: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const colors = ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3", "#1dd1a1"];

  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      {/* カラフルなブロック */}
      {colors.map((color, i) => {
        const progress = spring({
          frame: frame - startDelay - i * 5,
          fps,
          config: { damping: 12, stiffness: 200 },
        });

        return (
          <div
            key={`pop-block-${color}`}
            style={{
              position: "absolute",
              left: 80 + i * 220,
              top: 150 + (i % 2) * 100,
              width: 180,
              height: 180,
              background: color,
              borderRadius: 20,
              transform: `scale(${progress}) rotate(${(i - 2) * 5}deg)`,
            }}
          />
        );
      })}

      {/* テキスト */}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 100,
          fontFamily: font,
          fontSize: 80,
          fontWeight: 900,
          color: "#2d3436",
          opacity: lerp(frame, [startDelay + 30, startDelay + 50], [0, 1]),
        }}
      >
        POP!
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 9. ダークモード - 深い黒、微妙なグラデ
// ===================
export const Theme_DarkMode: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const glowIntensity = 0.5 + Math.sin(frame * 0.1) * 0.2;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0d0d0d 0%, #1a1a2e 100%)",
      }}
    >
      {/* 背景グロー */}
      <div
        style={{
          position: "absolute",
          left: "30%",
          top: "40%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, #6366f120 0%, transparent 70%)",
          filter: "blur(60px)",
          opacity: glowIntensity,
        }}
      />

      {/* コンテンツ */}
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
            fontSize: 14,
            color: "#6366f1",
            letterSpacing: 3,
            marginBottom: 20,
            opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
          }}
        >
          DARK MODE
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 56,
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1.2,
            opacity: lerp(frame, [startDelay + 10, startDelay + 30], [0, 1]),
          }}
        >
          Easy on
          <br />
          the eyes
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 16,
            color: "#666666",
            marginTop: 25,
            opacity: lerp(frame, [startDelay + 20, startDelay + 40], [0, 1]),
          }}
        >
          Designed for low-light environments
        </div>
      </div>

      {/* カード */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: "50%",
          transform: "translateY(-50%)",
          width: 280,
          background: "#1f1f2e",
          borderRadius: 16,
          padding: 25,
          border: "1px solid #2d2d3a",
          opacity: lerp(frame, [startDelay + 25, startDelay + 45], [0, 1]),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 15 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            }}
          />
          <div>
            <div style={{ fontFamily: font, fontSize: 14, fontWeight: 600, color: "#ffffff" }}>
              Notification
            </div>
            <div style={{ fontFamily: font, fontSize: 12, color: "#666666" }}>
              Just now
            </div>
          </div>
        </div>
        <div style={{ fontFamily: font, fontSize: 14, color: "#888888", lineHeight: 1.6 }}>
          Your dark mode preferences have been saved.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 10. グラデーション - カラフルなグラデ
// ===================
export const Theme_Gradient: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const gradientAngle = 135 + frame * 0.5;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientAngle}deg, 
          #667eea 0%, 
          #764ba2 25%, 
          #f093fb 50%, 
          #f5576c 75%, 
          #feca57 100%
        )`,
      }}
    >
      {/* オーバーレイ */}
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.2)" }} />

      {/* テキスト */}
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
            fontSize: 120,
            fontWeight: 900,
            color: "#ffffff",
            textShadow: "0 4px 30px rgba(0,0,0,0.3)",
            opacity: lerp(frame, [startDelay, startDelay + 25], [0, 1]),
            transform: `scale(${lerp(frame, [startDelay, startDelay + 25], [0.8, 1], EASE.out)})`,
          }}
        >
          Gradient
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 20,
            color: "rgba(255,255,255,0.8)",
            letterSpacing: 5,
            marginTop: 20,
            opacity: lerp(frame, [startDelay + 15, startDelay + 35], [0, 1]),
          }}
        >
          FLOW WITH COLORS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 11. テック/スタートアップ - モダン、クリーン
// ===================
export const Theme_Tech: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = spring({
    frame: frame - startDelay - 10,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  return (
    <AbsoluteFill style={{ background: "#fafafa" }}>
      {/* ヘッダー */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          display: "flex",
          alignItems: "center",
          gap: 15,
          opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          }}
        />
        <div style={{ fontFamily: font, fontSize: 18, fontWeight: 600, color: "#1a1a1a" }}>
          TechCo
        </div>
      </div>

      {/* メインコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 180,
          maxWidth: 500,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: "#6366f1",
            fontWeight: 500,
            marginBottom: 15,
            opacity: lerp(frame, [startDelay + 10, startDelay + 25], [0, 1]),
          }}
        >
          Introducing v2.0
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 52,
            fontWeight: 700,
            color: "#1a1a1a",
            lineHeight: 1.1,
            opacity: lerp(frame, [startDelay + 15, startDelay + 35], [0, 1]),
          }}
        >
          Build faster.
          <br />
          Ship smarter.
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 18,
            color: "#666666",
            marginTop: 25,
            lineHeight: 1.6,
            opacity: lerp(frame, [startDelay + 25, startDelay + 45], [0, 1]),
          }}
        >
          The modern platform for teams who move fast.
        </div>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            gap: 15,
            marginTop: 35,
            opacity: lerp(frame, [startDelay + 35, startDelay + 55], [0, 1]),
          }}
        >
          <button
            type="button"
            style={{
              fontFamily: font,
              fontSize: 15,
              fontWeight: 600,
              color: "#ffffff",
              background: "#6366f1",
              border: "none",
              borderRadius: 10,
              padding: "14px 28px",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
          <button
            type="button"
            style={{
              fontFamily: font,
              fontSize: 15,
              fontWeight: 500,
              color: "#1a1a1a",
              background: "transparent",
              border: "1px solid #e0e0e0",
              borderRadius: 10,
              padding: "14px 28px",
              cursor: "pointer",
            }}
          >
            Learn More
          </button>
        </div>
      </div>

      {/* プロダクトカード */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 150,
          width: 380,
          background: "#ffffff",
          borderRadius: 20,
          boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
          padding: 30,
          transform: `translateY(${(1 - cardProgress) * 50}px)`,
          opacity: cardProgress,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 25 }}>
          <div style={{ fontFamily: font, fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>
            Dashboard
          </div>
          <div style={{ fontFamily: font, fontSize: 12, color: "#22c55e" }}>
            +24.5%
          </div>
        </div>
        <div
          style={{
            height: 120,
            background: "linear-gradient(180deg, #6366f120 0%, transparent 100%)",
            borderRadius: 12,
            position: "relative",
          }}
        >
          {/* 簡易グラフ */}
          <svg width="100%" height="100%" viewBox="0 0 320 120" aria-hidden="true">
            <path
              d="M0 100 Q80 80, 160 60 T320 20"
              fill="none"
              stroke="#6366f1"
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 12. 3D/イソメトリック
// ===================
export const Theme_Isometric: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cubeProgress = spring({
    frame: frame - startDelay,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  return (
    <AbsoluteFill style={{ background: "#1a1a2e" }}>
      {/* イソメトリックグリッド */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%) rotateX(60deg) rotateZ(45deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* キューブ群 */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => {
            const delay = (row + col) * 5;
            const height = 40 + random(`cube-${row}-${col}`) * 60;
            const progress = spring({
              frame: frame - startDelay - delay,
              fps,
              config: { damping: 12, stiffness: 150 },
            });

            const colors = ["#6366f1", "#8b5cf6", "#a855f7"];
            const color = colors[(row + col) % 3];

            return (
              <div
                key={`iso-cube-${row}-${col}`}
                style={{
                  position: "absolute",
                  left: col * 80,
                  top: row * 80,
                  width: 60,
                  height: height * progress,
                  background: color,
                  transformStyle: "preserve-3d",
                  transform: `translateZ(${height * progress}px)`,
                  boxShadow: `
                    20px 20px 0 ${color}99,
                    40px 40px 0 ${color}66
                  `,
                }}
              />
            );
          })
        )}
      </div>

      {/* テキスト */}
      <div
        style={{
          position: "absolute",
          left: 80,
          bottom: 100,
          opacity: cubeProgress,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          3D Space
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 16,
            color: "#888888",
            marginTop: 10,
          }}
        >
          Isometric perspective
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 13. ナチュラル/オーガニック - 自然、アースカラー
// ===================
export const Theme_Natural: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const leafSway = Math.sin(frame * 0.05) * 5;

  return (
    <AbsoluteFill style={{ background: "#f5f1eb" }}>
      {/* 有機的な形状 */}
      <div
        style={{
          position: "absolute",
          right: -100,
          top: -100,
          width: 500,
          height: 500,
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          background: "#d4c5b0",
          opacity: 0.3,
          transform: `rotate(${leafSway}deg)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: -50,
          bottom: -50,
          width: 300,
          height: 300,
          borderRadius: "40% 60% 70% 30% / 40% 70% 30% 60%",
          background: "#8b9a7d",
          opacity: 0.2,
          transform: `rotate(${-leafSway}deg)`,
        }}
      />

      {/* コンテンツ */}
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
            fontSize: 14,
            color: "#8b9a7d",
            letterSpacing: 4,
            marginBottom: 20,
            opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
          }}
        >
          ORGANIC • NATURAL • PURE
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 64,
            fontWeight: 300,
            color: "#3d3d3d",
            lineHeight: 1.1,
            opacity: lerp(frame, [startDelay + 10, startDelay + 30], [0, 1]),
          }}
        >
          Back to
          <br />
          <span style={{ fontWeight: 600, color: "#5a6b4d" }}>Nature</span>
        </div>
      </div>

      {/* 葉のアイコン */}
      <svg
        style={{
          position: "absolute",
          right: 150,
          top: "50%",
          transform: `translateY(-50%) rotate(${leafSway}deg)`,
          opacity: lerp(frame, [startDelay + 20, startDelay + 40], [0, 1]),
        }}
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 10 C30 30, 20 60, 40 90 C50 100, 70 100, 80 90 C100 60, 90 30, 60 10"
          fill="#8b9a7d"
          opacity="0.6"
        />
        <path
          d="M60 20 L60 100"
          stroke="#5a6b4d"
          strokeWidth="2"
        />
      </svg>
    </AbsoluteFill>
  );
};

// ===================
// 14. モノクローム - 白黒の美学
// ===================
export const Theme_Monochrome: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const blockProgress = lerp(frame, [startDelay, startDelay + 30], [0, 1], EASE.out);

  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      {/* 黒いブロック */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `${blockProgress * 60}%`,
          height: "100%",
          background: "#000000",
        }}
      />

      {/* 白テキスト（黒背景上） */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: lerp(frame, [startDelay + 15, startDelay + 35], [0, 1]),
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 0.9,
          }}
        >
          BLACK
        </div>
      </div>

      {/* 黒テキスト（白背景上） */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: "50%",
          transform: "translateY(-50%)",
          textAlign: "right",
          opacity: lerp(frame, [startDelay + 25, startDelay + 45], [0, 1]),
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: 700,
            color: "#000000",
            lineHeight: 0.9,
          }}
        >
          WHITE
        </div>
      </div>

      {/* 中央の境界線 */}
      <div
        style={{
          position: "absolute",
          left: "60%",
          top: 100,
          width: 1,
          height: lerp(frame, [startDelay + 20, startDelay + 50], [0, 520], EASE.out),
          background: "#888888",
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// 15. ニューモーフィズム - ソフトな凹凸
// ===================
export const Theme_Neumorphism: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = spring({
    frame: frame - startDelay - 10,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const bgColor = "#e0e5ec";

  return (
    <AbsoluteFill style={{ background: bgColor }}>
      {/* メインカード */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${cardProgress})`,
          width: 400,
          background: bgColor,
          borderRadius: 30,
          padding: 40,
          boxShadow: `
            20px 20px 60px #bec3c9,
            -20px -20px 60px #ffffff
          `,
          opacity: cardProgress,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: "#7a8594",
            letterSpacing: 3,
            marginBottom: 20,
          }}
        >
          NEUMORPHISM
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 36,
            fontWeight: 600,
            color: "#3d4a5c",
            marginBottom: 30,
          }}
        >
          Soft UI
        </div>

        {/* ボタン（凸） */}
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 15,
            fontWeight: 500,
            color: "#6366f1",
            background: bgColor,
            border: "none",
            borderRadius: 15,
            padding: "15px 35px",
            cursor: "pointer",
            boxShadow: `
              8px 8px 16px #bec3c9,
              -8px -8px 16px #ffffff
            `,
          }}
        >
          Press me
        </button>

        {/* インプット（凹） */}
        <div
          style={{
            marginTop: 25,
            background: bgColor,
            borderRadius: 15,
            padding: "15px 20px",
            boxShadow: `
              inset 8px 8px 16px #bec3c9,
              inset -8px -8px 16px #ffffff
            `,
          }}
        >
          <span style={{ fontFamily: font, fontSize: 14, color: "#9aa5b4" }}>
            Type something...
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 16. ボーホー/ボヘミアン - 暖色、パターン
// ===================
export const Theme_Boho: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const textOpacity = lerp(frame, [startDelay + 15, startDelay + 35], [0, 1]);

  return (
    <AbsoluteFill style={{ background: "#faf3e8" }}>
      {/* パターン背景 */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, #d4a574 2px, transparent 2px),
            radial-gradient(circle at 75% 75%, #8b6d5c 2px, transparent 2px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.3,
        }}
      />

      {/* アーチ装飾 */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 100,
          width: 200,
          height: 300,
          borderRadius: "100px 100px 0 0",
          border: "3px solid #c4956a",
          borderBottom: "none",
          opacity: lerp(frame, [startDelay, startDelay + 30], [0, 1]),
        }}
      />

      {/* 太陽モチーフ */}
      <svg
        style={{
          position: "absolute",
          left: 100,
          top: 100,
          opacity: lerp(frame, [startDelay + 10, startDelay + 30], [0, 1]),
        }}
        width="80"
        height="80"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="40" cy="40" r="20" fill="#d4a574" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <line
            key={`sun-ray-${angle}`}
            x1="40"
            y1="5"
            x2="40"
            y2="15"
            stroke="#d4a574"
            strokeWidth="2"
            transform={`rotate(${angle} 40 40)`}
          />
        ))}
      </svg>

      {/* テキスト */}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 150,
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: "#8b6d5c",
            letterSpacing: 4,
            marginBottom: 15,
          }}
        >
          FREE SPIRIT
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 56,
            fontWeight: 300,
            color: "#5a4a3f",
            lineHeight: 1.1,
          }}
        >
          Bohemian
          <br />
          <span style={{ fontStyle: "italic" }}>Style</span>
        </div>
      </div>

      {/* 植物装飾 */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 80,
          width: 60,
          height: 100,
          borderLeft: "2px solid #7d8b6a",
          borderBottom: "2px solid #7d8b6a",
          borderBottomLeftRadius: 30,
          opacity: textOpacity,
        }}
      />
    </AbsoluteFill>
  );
};
