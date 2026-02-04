/**
 * プロフェッショナル・モーショングラフィックス
 * 
 * After Effectsで使われる本格的なモーションデザインテクニック
 * - カスタムイージング（ベジェカーブ）
 * - オフセット/スタガーアニメーション
 * - マスクリビール
 * - キネティックタイポグラフィ
 * - 抑制された洗練された動き
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from "remotion";
import { useMemo } from "react";

// フォント
const { fontFamily: interFont } = loadInter();
const { fontFamily: poppinsFont } = loadPoppins();

// プロフェッショナルなカラーパレット（抑制された色使い）
const COLORS = {
  black: "#0a0a0a",
  white: "#fafafa",
  gray: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
  },
  accent: "#2563eb", // 控えめなブルー
};

// ===================
// カスタムイージング関数
// ===================

// After Effects風のイージング
const EASE = {
  // 標準的なイーズアウト（ゆっくり停止）
  out: Easing.bezier(0.16, 1, 0.3, 1),
  // イーズイン（ゆっくり開始）
  in: Easing.bezier(0.7, 0, 0.84, 0),
  // イーズインアウト
  inOut: Easing.bezier(0.87, 0, 0.13, 1),
  // オーバーシュート（行き過ぎて戻る）
  overshoot: Easing.bezier(0.34, 1.56, 0.64, 1),
  // スナップ（素早く動いてゆっくり停止）
  snap: Easing.bezier(0.25, 0.1, 0.25, 1),
  // エラスティック風
  elastic: Easing.bezier(0.68, -0.6, 0.32, 1.6),
};

// ===================
// ユーティリティ
// ===================

// スタガーアニメーション用のディレイ計算
const getStaggerDelay = (index: number, staggerAmount: number = 3) => {
  return index * staggerAmount;
};

// オーバーシュート付きスプリング
const useOvershootSpring = (
  frame: number,
  fps: number,
  delay: number = 0,
  config = { damping: 12, stiffness: 200, overshootClamping: false }
) => {
  return spring({
    frame: frame - delay,
    fps,
    config,
  });
};

// ===================
// コンポーネント
// ===================

// 1. マスクリビール（横からスライドしてくる）
const MaskReveal: React.FC<{
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  duration?: number;
}> = ({ children, direction = "left", delay = 0, duration = 20 }) => {
  const frame = useCurrentFrame();
  
  const progress = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  
  const clipPath = useMemo(() => {
    switch (direction) {
      case "left":
        return `inset(0 ${100 - progress * 100}% 0 0)`;
      case "right":
        return `inset(0 0 0 ${100 - progress * 100}%)`;
      case "up":
        return `inset(${100 - progress * 100}% 0 0 0)`;
      case "down":
        return `inset(0 0 ${100 - progress * 100}% 0)`;
    }
  }, [direction, progress]);
  
  return (
    <div style={{ clipPath }}>
      {children}
    </div>
  );
};

// 2. スタガーテキスト用の文字コンポーネント
const StaggerChar: React.FC<{
  char: string;
  index: number;
  delay: number;
  staggerAmount: number;
  animationType: "fade" | "slide" | "scale";
}> = ({ char, index, delay, staggerAmount, animationType }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const charDelay = delay + getStaggerDelay(index, staggerAmount);
  const progress = useOvershootSpring(frame, fps, charDelay, {
    damping: 15,
    stiffness: 180,
    overshootClamping: false,
  });
  
  let transform = "";
  let opacity = 1;
  
  switch (animationType) {
    case "fade":
      opacity = progress;
      break;
    case "slide":
      transform = `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`;
      opacity = progress;
      break;
    case "scale":
      transform = `scale(${interpolate(progress, [0, 1], [0.5, 1])})`;
      opacity = progress;
      break;
  }
  
  return (
    <span
      style={{
        display: "inline-block",
        transform,
        opacity,
        whiteSpace: char === " " ? "pre" : "normal",
      }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  );
};

// スタガーテキスト（文字が順番に現れる）
const StaggerText: React.FC<{
  text: string;
  delay?: number;
  staggerAmount?: number;
  style?: React.CSSProperties;
  animationType?: "fade" | "slide" | "scale";
}> = ({ text, delay = 0, staggerAmount = 2, style, animationType = "slide" }) => {
  const chars = text.split("");
  
  return (
    <span style={{ display: "inline-flex", ...style }}>
      {chars.map((char, i) => (
        <StaggerChar
          key={`char-${i}-${char}`}
          char={char}
          index={i}
          delay={delay}
          staggerAmount={staggerAmount}
          animationType={animationType}
        />
      ))}
    </span>
  );
};

// 3. ラインドロー（線が描かれるアニメーション）
const LineDraw: React.FC<{
  width: number;
  delay?: number;
  duration?: number;
  color?: string;
  thickness?: number;
  direction?: "ltr" | "rtl" | "center";
}> = ({ 
  width, 
  delay = 0, 
  duration = 25,
  color = COLORS.accent,
  thickness = 2,
  direction = "ltr"
}) => {
  const frame = useCurrentFrame();
  
  const progress = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  
  const lineStyle = useMemo(() => {
    switch (direction) {
      case "ltr":
        return { width: width * progress, left: 0 };
      case "rtl":
        return { width: width * progress, right: 0 };
      case "center":
        return { 
          width: width * progress, 
          left: "50%",
          transform: "translateX(-50%)",
        };
    }
  }, [direction, progress, width]);
  
  return (
    <div
      style={{
        position: "relative",
        height: thickness,
        background: color,
        ...lineStyle,
      }}
    />
  );
};

// 4. スムーズカウンター（数字がカウントアップ）
const SmoothCounter: React.FC<{
  from: number;
  to: number;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
  suffix?: string;
}> = ({ from, to, delay = 0, duration = 40, style, suffix = "" }) => {
  const frame = useCurrentFrame();
  
  const progress = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  
  const value = Math.round(interpolate(progress, [0, 1], [from, to]));
  
  return (
    <span style={style}>
      {value.toLocaleString()}{suffix}
    </span>
  );
};

// ===================
// シーンコンポーネント
// ===================

// シーン1: ミニマルオープニング
const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // 全体のフェードイン
  const sceneOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  
  // ロゴのスケール（オーバーシュート付き）
  const logoScale = useOvershootSpring(frame, fps, 15, {
    damping: 12,
    stiffness: 150,
    overshootClamping: false,
  });
  
  return (
    <AbsoluteFill
      style={{
        background: COLORS.black,
        opacity: sceneOpacity,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* センターライン */}
      <div style={{ position: "absolute", top: "50%", width: "100%" }}>
        <LineDraw width={200} delay={5} duration={30} direction="center" />
      </div>
      
      {/* ロゴテキスト */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 80,
            fontWeight: 600,
            color: COLORS.white,
            letterSpacing: -2,
          }}
        >
          REMOTION
        </div>
        <div
          style={{
            fontFamily: interFont,
            fontSize: 14,
            color: COLORS.gray[500],
            letterSpacing: 8,
            marginTop: 16,
          }}
        >
          <MaskReveal delay={40} duration={25}>
            PROGRAMMATIC VIDEO
          </MaskReveal>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// キネティックワードコンポーネント
const KineticWord: React.FC<{
  word: string;
  index: number;
  isLast: boolean;
}> = ({ word, index, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const wordDelay = index * 25;
  const scale = useOvershootSpring(frame, fps, wordDelay, {
    damping: 14,
    stiffness: 200,
    overshootClamping: false,
  });
  
  // 前の単語はフェードアウト
  const fadeOut = !isLast
    ? interpolate(frame, [wordDelay + 20, wordDelay + 25], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  
  return (
    <div
      style={{
        position: index === 0 ? "relative" : "absolute",
        left: 0,
        right: 0,
        transform: `scale(${scale})`,
        opacity: scale * fadeOut,
      }}
    >
      <span
        style={{
          fontFamily: poppinsFont,
          fontSize: 120,
          fontWeight: 800,
          color: COLORS.black,
          letterSpacing: -4,
        }}
      >
        {word}
      </span>
    </div>
  );
};

// シーン2: キネティックタイポグラフィ
const TypographyScene: React.FC = () => {
  const words = ["CREATE", "ANIMATE", "RENDER"];
  
  return (
    <AbsoluteFill
      style={{
        background: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        {words.map((word, i) => (
          <KineticWord
            key={word}
            word={word}
            index={i}
            isLast={i === words.length - 1}
          />
        ))}
      </div>
      
      {/* サブテキスト */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <StaggerText
          text="with React"
          delay={70}
          staggerAmount={3}
          animationType="slide"
          style={{
            fontFamily: interFont,
            fontSize: 24,
            fontWeight: 500,
            color: COLORS.gray[600],
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// データスタットコンポーネント
const DataStat: React.FC<{
  label: string;
  value: number;
  suffix: string;
  index: number;
}> = ({ label, value, suffix, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const delay = index * 15;
  const scale = useOvershootSpring(frame, fps, delay + 10, {
    damping: 15,
    stiffness: 150,
    overshootClamping: false,
  });
  
  return (
    <div
      style={{
        textAlign: "center",
        transform: `scale(${scale})`,
        opacity: scale,
      }}
    >
      <div
        style={{
          fontFamily: poppinsFont,
          fontSize: 72,
          fontWeight: 700,
          color: COLORS.white,
          lineHeight: 1,
        }}
      >
        <SmoothCounter
          from={0}
          to={value}
          delay={delay + 15}
          duration={35}
          suffix={suffix}
        />
      </div>
      <div style={{ marginTop: 20 }}>
        <LineDraw
          width={60}
          delay={delay + 25}
          duration={20}
          color={COLORS.accent}
          direction="center"
        />
      </div>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 14,
          color: COLORS.gray[500],
          marginTop: 16,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        <MaskReveal delay={delay + 30} duration={20}>
          {label}
        </MaskReveal>
      </div>
    </div>
  );
};

// シーン3: データビジュアライゼーション
const DataScene: React.FC = () => {
  const stats = [
    { label: "Components", value: 50, suffix: "+" },
    { label: "FPS", value: 60, suffix: "" },
    { label: "Export Time", value: 3, suffix: "s" },
  ];
  
  return (
    <AbsoluteFill
      style={{
        background: COLORS.gray[900],
        justifyContent: "center",
        alignItems: "center",
        padding: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 100,
          alignItems: "flex-start",
        }}
      >
        {stats.map((stat, i) => (
          <DataStat
            key={stat.label}
            label={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            index={i}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// 特徴アイテムコンポーネント
const FeatureItem: React.FC<{
  feature: string;
  index: number;
}> = ({ feature, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const delay = 40 + index * 12;
  const progress = useOvershootSpring(frame, fps, delay, {
    damping: 18,
    stiffness: 150,
    overshootClamping: false,
  });
  
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity: progress,
        transform: `translateX(${interpolate(progress, [0, 1], [-30, 0])}px)`,
      }}
    >
      {/* チェックマーク */}
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: COLORS.accent,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${progress})`,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d="M2 6L5 9L10 3"
            stroke={COLORS.white}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={20}
            strokeDashoffset={interpolate(progress, [0, 1], [20, 0])}
          />
        </svg>
      </div>
      
      <span
        style={{
          fontFamily: interFont,
          fontSize: 20,
          color: COLORS.gray[300],
        }}
      >
        {feature}
      </span>
    </div>
  );
};

// シーン4: 特徴リスト
const FeaturesScene: React.FC = () => {
  const features = [
    "React-based architecture",
    "TypeScript support",
    "Server-side rendering",
    "Infinite scalability",
  ];
  
  return (
    <AbsoluteFill
      style={{
        background: COLORS.black,
        justifyContent: "center",
        padding: 120,
      }}
    >
      <div style={{ maxWidth: 800 }}>
        {/* ヘッダー */}
        <div style={{ marginBottom: 60 }}>
          <MaskReveal delay={5} duration={25} direction="left">
            <span
              style={{
                fontFamily: interFont,
                fontSize: 14,
                color: COLORS.accent,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              Features
            </span>
          </MaskReveal>
          <div style={{ marginTop: 16 }}>
            <StaggerText
              text="Built for developers"
              delay={15}
              staggerAmount={2}
              animationType="slide"
              style={{
                fontFamily: poppinsFont,
                fontSize: 48,
                fontWeight: 600,
                color: COLORS.white,
              }}
            />
          </div>
        </div>
        
        {/* 特徴リスト */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {features.map((feature, i) => (
            <FeatureItem key={feature} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// シーン5: クロージング
const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const logoScale = useOvershootSpring(frame, fps, 10, {
    damping: 10,
    stiffness: 100,
    overshootClamping: false,
  });
  
  // フェードアウト
  const fadeOut = interpolate(frame, [80, 100], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });
  
  return (
    <AbsoluteFill
      style={{
        background: COLORS.black,
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          transform: `scale(${logoScale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 64,
            fontWeight: 600,
            color: COLORS.white,
            letterSpacing: -1,
          }}
        >
          remotion.dev
        </div>
        
        <div style={{ marginTop: 30 }}>
          <LineDraw
            width={120}
            delay={25}
            duration={30}
            color={COLORS.gray[700]}
            direction="center"
          />
        </div>
        
        <div style={{ marginTop: 30 }}>
          <StaggerText
            text="Start building today"
            delay={35}
            staggerAmount={2}
            animationType="fade"
            style={{
              fontFamily: interFont,
              fontSize: 18,
              color: COLORS.gray[500],
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// トランジション
// ===================

// クロスフェードトランジション
const CrossFade: React.FC<{
  startFrame: number;
  duration?: number;
}> = ({ startFrame, duration = 15 }) => {
  const frame = useCurrentFrame();
  
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.inOut }
  );
  
  return (
    <AbsoluteFill
      style={{
        background: COLORS.black,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ===================
// メインコンポジション
// ===================
export const ProShowcase: React.FC = () => {
  // シーンタイミング（余裕を持った間を取る）
  const scene1Duration = 80;   // オープニング
  const scene2Duration = 90;   // タイポグラフィ
  const scene3Duration = 100;  // データ
  const scene4Duration = 110;  // 特徴
  const scene5Duration = 100;  // クロージング
  
  const scene1End = scene1Duration;
  const scene2End = scene1End + scene2Duration;
  const scene3End = scene2End + scene3Duration;
  const scene4End = scene3End + scene4Duration;
  
  return (
    <AbsoluteFill style={{ background: COLORS.black }}>
      {/* シーン1: オープニング */}
      <Sequence from={0} durationInFrames={scene1Duration}>
        <OpeningScene />
      </Sequence>
      
      {/* トランジション 1→2 */}
      <CrossFade startFrame={scene1End - 20} duration={20} />
      
      {/* シーン2: タイポグラフィ */}
      <Sequence from={scene1End} durationInFrames={scene2Duration}>
        <TypographyScene />
      </Sequence>
      
      {/* トランジション 2→3 */}
      <CrossFade startFrame={scene2End - 15} duration={15} />
      
      {/* シーン3: データ */}
      <Sequence from={scene2End} durationInFrames={scene3Duration}>
        <DataScene />
      </Sequence>
      
      {/* トランジション 3→4 */}
      <CrossFade startFrame={scene3End - 15} duration={15} />
      
      {/* シーン4: 特徴 */}
      <Sequence from={scene3End} durationInFrames={scene4Duration}>
        <FeaturesScene />
      </Sequence>
      
      {/* トランジション 4→5 */}
      <CrossFade startFrame={scene4End - 20} duration={20} />
      
      {/* シーン5: クロージング */}
      <Sequence from={scene4End} durationInFrames={scene5Duration}>
        <ClosingScene />
      </Sequence>
    </AbsoluteFill>
  );
};
