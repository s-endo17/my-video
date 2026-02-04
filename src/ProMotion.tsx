/**
 * 本当のプロフェッショナル・モーショングラフィックス
 * 
 * 特徴：
 * - 画面全体を使う（隅々まで要素がある）
 * - レイヤーの重なり（前景・中景・背景）
 * - 異なるスケールの要素が共存
 * - 装飾的要素（グリッド、座標、番号、線）
 * - 非対称だが意図的な配置
 * - 複数の要素が同時に異なる動きをする
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from "remotion";

const { fontFamily: font } = loadInter();

// カラーパレット
const C = {
  bg: "#0a0a0a",
  white: "#ffffff",
  gray: "#666666",
  lightGray: "#333333",
  accent: "#ff3d00",
  accent2: "#00ff88",
};

const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.87, 0, 0.13, 1),
};

// ===================
// 共通コンポーネント
// ===================

// 装飾グリッド
const GridOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => {
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      {/* 縦線 */}
      {[0, 25, 50, 75, 100].map((x) => (
        <div
          key={`v-${x}`}
          style={{
            position: "absolute",
            left: `${x}%`,
            top: 0,
            width: 1,
            height: "100%",
            background: C.white,
          }}
        />
      ))}
      {/* 横線 */}
      {[0, 33, 66, 100].map((y) => (
        <div
          key={`h-${y}`}
          style={{
            position: "absolute",
            left: 0,
            top: `${y}%`,
            width: "100%",
            height: 1,
            background: C.white,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// 装飾テキスト（座標など）
const DecorativeText: React.FC<{
  text: string;
  x: number | string;
  y: number | string;
  opacity?: number;
  size?: number;
}> = ({ text, x, y, opacity = 0.4, size = 10 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontFamily: font,
        fontSize: size,
        fontWeight: 500,
        color: C.white,
        opacity,
        letterSpacing: 1,
      }}
    >
      {text}
    </div>
  );
};

// 動く装飾線
const AnimatedLine: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay?: number;
  color?: string;
}> = ({ x1, y1, x2, y2, delay = 0, color = C.accent }) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame - delay, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

  return (
    <div
      style={{
        position: "absolute",
        left: x1,
        top: y1,
        width: length * progress,
        height: 2,
        background: color,
        transform: `rotate(${angle}deg)`,
        transformOrigin: "0 50%",
      }}
    />
  );
};

// ===================
// シーン1: オープニング - 画面全体を使う
// ===================
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 各要素のアニメーション
  const mainTextY = interpolate(frame, [10, 40], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  const subTextX = interpolate(frame, [25, 55], [-100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  const numberScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const lineProgress = interpolate(frame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  const decorOpacity = interpolate(frame, [0, 30], [0, 0.4], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      {/* 背景グリッド */}
      <GridOverlay opacity={interpolate(frame, [0, 20], [0, 0.06], { extrapolateRight: "clamp" })} />

      {/* 左上: 番号 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 50,
          transform: `scale(${numberScale})`,
        }}
      >
        <span
          style={{
            fontFamily: font,
            fontSize: 200,
            fontWeight: 800,
            color: C.accent,
            opacity: 0.15,
            lineHeight: 0.8,
          }}
        >
          01
        </span>
      </div>

      {/* 左上: 小さなラベル */}
      <DecorativeText text="CHAPTER" x={60} y={50} opacity={decorOpacity} />
      <DecorativeText text="—" x={130} y={50} opacity={decorOpacity} />
      <DecorativeText text="INTRO" x={150} y={50} opacity={decorOpacity} />

      {/* メインテキスト - 左寄せ、上部 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 180,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 120,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.9,
            letterSpacing: -4,
            transform: `translateY(${mainTextY}px)`,
          }}
        >
          CREATE
        </div>
      </div>

      {/* 2行目 - 少し右にずらす */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 290,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 120,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.9,
            letterSpacing: -4,
            transform: `translateY(${mainTextY}px)`,
            transitionDelay: "100ms",
          }}
        >
          VIDEOS
        </div>
      </div>

      {/* アクセントライン */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 430,
          width: 300 * lineProgress,
          height: 4,
          background: C.accent,
        }}
      />

      {/* 右側: サブテキスト */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 200,
          textAlign: "right",
          transform: `translateX(${subTextX}px)`,
          opacity: interpolate(frame, [25, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            fontWeight: 500,
            color: C.gray,
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          POWERED BY
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 32,
            fontWeight: 700,
            color: C.white,
          }}
        >
          REACT
        </div>
      </div>

      {/* 右下: 座標表示 */}
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 50,
          textAlign: "right",
          opacity: decorOpacity,
        }}
      >
        <div style={{ fontFamily: font, fontSize: 10, color: C.gray, letterSpacing: 1 }}>
          X: 1280 Y: 720
        </div>
        <div style={{ fontFamily: font, fontSize: 10, color: C.gray, letterSpacing: 1, marginTop: 4 }}>
          FPS: 30 / FRAME: {String(frame).padStart(4, "0")}
        </div>
      </div>

      {/* 左下: プログレス */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 50,
          display: "flex",
          alignItems: "center",
          gap: 15,
          opacity: decorOpacity,
        }}
      >
        <div
          style={{
            width: 100,
            height: 2,
            background: C.lightGray,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: `${(frame / 90) * 100}%`,
              height: "100%",
              background: C.accent,
            }}
          />
        </div>
        <span style={{ fontFamily: font, fontSize: 10, color: C.gray }}>
          {Math.round((frame / 90) * 100)}%
        </span>
      </div>

      {/* 装飾: 右上の円 */}
      <div
        style={{
          position: "absolute",
          right: -100,
          top: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          border: `1px solid ${C.lightGray}`,
          opacity: decorOpacity * 0.5,
        }}
      />

      {/* 装飾: ドット */}
      {[
        { x: 800, y: 500 },
        { x: 850, y: 520 },
        { x: 820, y: 550 },
      ].map((dot, i) => (
        <div
          key={`dot-${dot.x}-${dot.y}`}
          style={{
            position: "absolute",
            left: dot.x,
            top: dot.y,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: C.accent,
            opacity: interpolate(frame - 30 - i * 5, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// ===================
// シーン2: データ表示 - 複数レイヤー
// ===================
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { value: "60", label: "FPS", x: 100, y: 150 },
    { value: "4K", label: "RESOLUTION", x: 500, y: 280 },
    { value: "∞", label: "SCALABLE", x: 900, y: 180 },
  ];

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <GridOverlay opacity={0.04} />

      {/* 背景の大きなテキスト */}
      <div
        style={{
          position: "absolute",
          right: -50,
          bottom: -80,
          fontFamily: font,
          fontSize: 400,
          fontWeight: 900,
          color: C.white,
          opacity: 0.03,
          lineHeight: 0.8,
        }}
      >
        02
      </div>

      {/* 統計データ */}
      {stats.map((stat, i) => {
        const delay = i * 12;
        const scale = spring({
          frame: frame - delay,
          fps,
          config: { damping: 15, stiffness: 120 },
        });

        const labelOpacity = interpolate(frame - delay - 10, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={stat.label}
            style={{
              position: "absolute",
              left: stat.x,
              top: stat.y,
            }}
          >
            {/* 大きな数字 */}
            <div
              style={{
                fontFamily: font,
                fontSize: 140,
                fontWeight: 800,
                color: C.white,
                lineHeight: 0.9,
                transform: `scale(${scale})`,
                transformOrigin: "left top",
              }}
            >
              {stat.value}
            </div>
            {/* ラベル */}
            <div
              style={{
                fontFamily: font,
                fontSize: 12,
                fontWeight: 500,
                color: C.accent,
                letterSpacing: 3,
                marginTop: 10,
                opacity: labelOpacity,
              }}
            >
              {stat.label}
            </div>
            {/* アンダーライン */}
            <div
              style={{
                width: 40,
                height: 2,
                background: C.accent,
                marginTop: 8,
                transform: `scaleX(${scale})`,
                transformOrigin: "left",
              }}
            />
          </div>
        );
      })}

      {/* 接続線 */}
      <AnimatedLine x1={240} y1={220} x2={480} y2={300} delay={20} color={C.lightGray} />
      <AnimatedLine x1={640} y1={350} x2={880} y2={250} delay={35} color={C.lightGray} />

      {/* 右上: テキスト */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 50,
          textAlign: "right",
          opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ fontFamily: font, fontSize: 11, color: C.gray, letterSpacing: 2 }}>
          PERFORMANCE METRICS
        </div>
      </div>

      {/* 左下: コード風テキスト */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 80,
          fontFamily: font,
          fontSize: 11,
          color: C.gray,
          opacity: interpolate(frame, [30, 50], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ color: C.accent }}>{"// optimized for speed"}</div>
        <div style={{ marginTop: 4 }}>render({"<Video />"});</div>
      </div>

      {/* 装飾円 */}
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 450,
          width: 150,
          height: 150,
          borderRadius: "50%",
          border: `1px solid ${C.lightGray}`,
          opacity: 0.3,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// シーン3: 機能紹介 - グリッドレイアウト（非対称）
// ===================
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { title: "REACT", desc: "Component-based", x: 60, y: 120, size: 80 },
    { title: "TYPESCRIPT", desc: "Type-safe", x: 400, y: 250, size: 60 },
    { title: "SSR", desc: "Server rendering", x: 750, y: 150, size: 50 },
    { title: "API", desc: "Programmatic", x: 200, y: 420, size: 45 },
    { title: "CLI", desc: "Command line", x: 600, y: 480, size: 40 },
  ];

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <GridOverlay opacity={0.05} />

      {/* 背景番号 */}
      <div
        style={{
          position: "absolute",
          left: -30,
          top: 50,
          fontFamily: font,
          fontSize: 300,
          fontWeight: 900,
          color: C.white,
          opacity: 0.02,
        }}
      >
        03
      </div>

      {/* 機能リスト */}
      {features.map((f, i) => {
        const delay = 5 + i * 8;
        const progress = spring({
          frame: frame - delay,
          fps,
          config: { damping: 18, stiffness: 100 },
        });

        const opacity = interpolate(progress, [0, 0.5], [0, 1], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={f.title}
            style={{
              position: "absolute",
              left: f.x,
              top: f.y,
              transform: `scale(${progress})`,
              transformOrigin: "left top",
              opacity,
            }}
          >
            <div
              style={{
                fontFamily: font,
                fontSize: f.size,
                fontWeight: 700,
                color: C.white,
                lineHeight: 0.9,
              }}
            >
              {f.title}
            </div>
            <div
              style={{
                fontFamily: font,
                fontSize: 11,
                color: C.gray,
                marginTop: 8,
                letterSpacing: 1,
              }}
            >
              {f.desc}
            </div>
          </div>
        );
      })}

      {/* 装飾: 十字 */}
      <div
        style={{
          position: "absolute",
          right: 100,
          bottom: 100,
          opacity: 0.3,
        }}
      >
        <div style={{ width: 30, height: 1, background: C.white, position: "absolute", left: -15, top: 0 }} />
        <div style={{ width: 1, height: 30, background: C.white, position: "absolute", left: 0, top: -15 }} />
      </div>

      {/* 右上ラベル */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 50,
          fontFamily: font,
          fontSize: 11,
          color: C.accent,
          letterSpacing: 2,
          opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        FEATURES
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン4: 引用/ステートメント
// ===================
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();

  const lineWidth = interpolate(frame, [0, 40], [0, 300], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  const textOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const quoteY = interpolate(frame, [15, 45], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  return (
    <AbsoluteFill style={{ background: C.white, overflow: "hidden" }}>
      {/* 背景の大きなクォート */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 80,
          fontFamily: font,
          fontSize: 400,
          fontWeight: 900,
          color: C.bg,
          opacity: 0.05,
          lineHeight: 0.6,
        }}
      >
        "
      </div>

      {/* メイン引用 */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 200,
          maxWidth: 800,
        }}
      >
        <div
          style={{
            width: lineWidth,
            height: 3,
            background: C.accent,
            marginBottom: 30,
          }}
        />
        <div
          style={{
            fontFamily: font,
            fontSize: 48,
            fontWeight: 600,
            color: C.bg,
            lineHeight: 1.3,
            opacity: textOpacity,
            transform: `translateY(${quoteY}px)`,
          }}
        >
          Make videos programmatically.
          <br />
          <span style={{ color: C.gray }}>Ship faster. Scale infinitely.</span>
        </div>
      </div>

      {/* 右下: 出典 */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 100,
          textAlign: "right",
          opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ fontFamily: font, fontSize: 14, fontWeight: 600, color: C.bg }}>
          REMOTION
        </div>
        <div style={{ fontFamily: font, fontSize: 11, color: C.gray, marginTop: 4, letterSpacing: 1 }}>
          remotion.dev
        </div>
      </div>

      {/* 左下: ページ番号 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 50,
          fontFamily: font,
          fontSize: 10,
          color: C.gray,
          letterSpacing: 2,
          opacity: 0.5,
        }}
      >
        04 / 06
      </div>

      {/* 装飾線 */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 2,
          height: "100%",
          background: C.accent,
          opacity: 0.3,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// シーン5: テクニカル
// ===================
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();

  // コードのタイピング
  const codeLines = [
    "import { Video } from 'remotion';",
    "",
    "export const MyVideo = () => {",
    "  return <Video src={clip} />;",
    "};",
  ];

  const totalChars = codeLines.join("\n").length;
  const typedChars = Math.floor(interpolate(frame, [10, 80], [0, totalChars], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));

  let charCount = 0;
  const displayCode = codeLines.map((line) => {
    const lineStart = charCount;
    charCount += line.length + 1;
    const visibleChars = Math.max(0, Math.min(line.length, typedChars - lineStart));
    return line.slice(0, visibleChars);
  });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <GridOverlay opacity={0.03} />

      {/* 背景番号 */}
      <div
        style={{
          position: "absolute",
          right: 50,
          top: -50,
          fontFamily: font,
          fontSize: 350,
          fontWeight: 900,
          color: C.white,
          opacity: 0.02,
        }}
      >
        05
      </div>

      {/* 左上: ラベル */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 50,
          display: "flex",
          alignItems: "center",
          gap: 15,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: C.accent2,
          }}
        />
        <span style={{ fontFamily: font, fontSize: 11, color: C.gray, letterSpacing: 2 }}>
          CODE EXAMPLE
        </span>
      </div>

      {/* コードブロック */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 150,
          fontFamily: "monospace",
          fontSize: 20,
          color: C.white,
          lineHeight: 1.8,
          whiteSpace: "pre",
        }}
      >
        {displayCode.map((line, i) => (
          <div key={`line-${i}-${codeLines[i].slice(0, 10)}`}>
            <span style={{ color: C.gray, marginRight: 20, fontSize: 14 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              style={{
                color: line.includes("import") || line.includes("export") || line.includes("const")
                  ? C.accent
                  : line.includes("return")
                  ? C.accent2
                  : C.white,
              }}
            >
              {line}
            </span>
          </div>
        ))}
        {/* カーソル */}
        <span
          style={{
            opacity: Math.floor(frame / 15) % 2,
            color: C.white,
          }}
        >
          |
        </span>
      </div>

      {/* 右側: 出力プレビュー */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 150,
          width: 400,
          height: 225,
          background: C.lightGray,
          borderRadius: 8,
          overflow: "hidden",
          opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: `linear-gradient(135deg, ${C.accent}20, ${C.accent2}20)`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 24,
              fontWeight: 600,
              color: C.white,
            }}
          >
            OUTPUT
          </div>
        </div>
      </div>

      {/* 右下: 矢印 */}
      <div
        style={{
          position: "absolute",
          right: 260,
          top: 300,
          transform: "rotate(-45deg)",
          opacity: interpolate(frame, [60, 75], [0, 0.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ width: 60, height: 2, background: C.gray }} />
        <div
          style={{
            width: 0,
            height: 0,
            borderTop: "6px solid transparent",
            borderBottom: "6px solid transparent",
            borderLeft: `10px solid ${C.gray}`,
            position: "absolute",
            right: -8,
            top: -5,
          }}
        />
      </div>

      {/* 下部: テクニカルスペック */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 50,
          display: "flex",
          gap: 60,
          opacity: interpolate(frame, [40, 60], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        {[
          { label: "BUNDLE", value: "12KB" },
          { label: "DEPS", value: "React" },
          { label: "LICENSE", value: "MIT" },
        ].map((spec) => (
          <div key={spec.label}>
            <div style={{ fontFamily: font, fontSize: 10, color: C.gray, letterSpacing: 1 }}>
              {spec.label}
            </div>
            <div style={{ fontFamily: font, fontSize: 14, color: C.white, marginTop: 4 }}>
              {spec.value}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン6: エンディング
// ===================
const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const elementsOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // フェードアウト
  const fadeOut = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden", opacity: fadeOut }}>
      <GridOverlay opacity={0.04} />

      {/* 中央やや左: ロゴ */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: "50%",
          transform: `translateY(-50%) scale(${logoScale})`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: 700,
            color: C.white,
            letterSpacing: -2,
          }}
        >
          Remotion
        </div>
        <div
          style={{
            width: 60,
            height: 3,
            background: C.accent,
            marginTop: 20,
          }}
        />
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: C.gray,
            marginTop: 15,
            letterSpacing: 2,
          }}
        >
          remotion.dev
        </div>
      </div>

      {/* 右側: CTA */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: "50%",
          transform: "translateY(-50%)",
          textAlign: "right",
          opacity: elementsOpacity,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 16,
            color: C.white,
            marginBottom: 10,
          }}
        >
          Start building
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 11,
            color: C.gray,
            letterSpacing: 1,
          }}
        >
          npm create video
        </div>
      </div>

      {/* 四隅の装飾 */}
      <div style={{ position: "absolute", left: 40, top: 40, opacity: elementsOpacity * 0.3 }}>
        <div style={{ width: 20, height: 1, background: C.white }} />
        <div style={{ width: 1, height: 20, background: C.white }} />
      </div>
      <div style={{ position: "absolute", right: 40, top: 40, opacity: elementsOpacity * 0.3 }}>
        <div style={{ width: 20, height: 1, background: C.white, marginLeft: "auto" }} />
        <div style={{ width: 1, height: 20, background: C.white, marginLeft: "auto" }} />
      </div>
      <div style={{ position: "absolute", left: 40, bottom: 40, opacity: elementsOpacity * 0.3 }}>
        <div style={{ width: 1, height: 20, background: C.white }} />
        <div style={{ width: 20, height: 1, background: C.white }} />
      </div>
      <div style={{ position: "absolute", right: 40, bottom: 40, opacity: elementsOpacity * 0.3 }}>
        <div style={{ width: 1, height: 20, background: C.white, marginLeft: "auto" }} />
        <div style={{ width: 20, height: 1, background: C.white, marginLeft: "auto" }} />
      </div>

      {/* 下部中央: クレジット */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 40,
          transform: "translateX(-50%)",
          fontFamily: font,
          fontSize: 10,
          color: C.gray,
          letterSpacing: 3,
          opacity: elementsOpacity * 0.5,
        }}
      >
        MADE WITH REMOTION
      </div>
    </AbsoluteFill>
  );
};

// ===================
// メインコンポジション
// ===================
export const ProMotion: React.FC = () => {
  const s1 = 90;  // オープニング
  const s2 = 95;  // データ
  const s3 = 85;  // 機能
  const s4 = 80;  // 引用
  const s5 = 95;  // テクニカル
  const s6 = 95;  // エンディング

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Sequence from={0} durationInFrames={s1}>
        <Scene1 />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2}>
        <Scene2 />
      </Sequence>
      <Sequence from={s1 + s2} durationInFrames={s3}>
        <Scene3 />
      </Sequence>
      <Sequence from={s1 + s2 + s3} durationInFrames={s4}>
        <Scene4 />
      </Sequence>
      <Sequence from={s1 + s2 + s3 + s4} durationInFrames={s5}>
        <Scene5 />
      </Sequence>
      <Sequence from={s1 + s2 + s3 + s4 + s5} durationInFrames={s6}>
        <Scene6 />
      </Sequence>
    </AbsoluteFill>
  );
};
