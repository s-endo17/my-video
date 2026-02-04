/**
 * ナレーション付き動画コンポジション
 *
 * ElevenLabsで生成した音声とタイミングデータを使用して
 * 字幕とシーンを自動同期
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadNotoSansJP } from "@remotion/google-fonts/NotoSansJP";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { LightLeak } from "@remotion/light-leaks";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// フォント
const { fontFamily: interFont } = loadInter();
const { fontFamily: poppinsFont } = loadPoppins();
const { fontFamily: notoSansFont } = loadNotoSansJP();

// カラーパレット
const COLORS = {
  primary: "#6366f1",
  secondary: "#ec4899",
  accent: "#06b6d4",
  purple: "#8b5cf6",
  emerald: "#10b981",
  dark: "#0f172a",
  darker: "#020617",
  light: "#f8fafc",
  muted: "#94a3b8",
};

// ナレーションデータの型定義
interface NarrationSegment {
  id: string;
  text: string;
  startTime: number;
  endTime: number;
  startFrame: number;
  endFrame: number;
}

interface NarrationData {
  fps: number;
  totalDuration: number;
  totalFrames: number;
  segments: NarrationSegment[];
}

// デフォルトのナレーションデータ（生成前のプレビュー用）
const DEFAULT_NARRATION: NarrationData = {
  fps: 30,
  totalDuration: 20,
  totalFrames: 600,
  segments: [
    { id: "intro", text: "Remotion。Reactで動画を作る、新しい方法。", startTime: 0, endTime: 3.5, startFrame: 0, endFrame: 105 },
    { id: "features", text: "Three.jsで3Dグラフィックス。Lottieでプロ品質のアニメーション。", startTime: 4, endTime: 8, startFrame: 120, endFrame: 240 },
    { id: "dataviz", text: "データビジュアライゼーションも、コードで完全制御。", startTime: 8.5, endTime: 12, startFrame: 255, endFrame: 360 },
    { id: "parallax", text: "パララックス効果で、奥行きのある映像表現。", startTime: 12.5, endTime: 16, startFrame: 375, endFrame: 480 },
    { id: "finale", text: "すべてがプログラマブル。Remotion。", startTime: 16.5, endTime: 20, startFrame: 495, endFrame: 600 },
  ],
};

// ===================
// 字幕コンポーネント
// ===================
const Subtitle: React.FC<{
  text: string;
  isActive: boolean;
  progress: number;
}> = ({ text, isActive, progress }) => {
  const opacity = isActive ? interpolate(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const y = interpolate(opacity, [0, 1], [20, 0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "16px 32px",
          background: "rgba(0, 0, 0, 0.75)",
          borderRadius: 12,
          backdropFilter: "blur(10px)",
        }}
      >
        <span
          style={{
            fontFamily: notoSansFont,
            fontSize: 28,
            fontWeight: 500,
            color: COLORS.light,
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

// ===================
// 3D回転ロゴ
// ===================
const Logo3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, delay: 10, config: { damping: 12 } });
  const rotY = frame * 0.02;
  const floatY = Math.sin(frame * 0.05) * 0.15;

  return (
    <group scale={scale} position={[0, floatY, 0]}>
      <mesh rotation={[0, rotY, 0]}>
        <torusKnotGeometry args={[1, 0.35, 128, 16]} />
        <meshStandardMaterial
          color={COLORS.primary}
          metalness={0.9}
          roughness={0.1}
          emissive={COLORS.primary}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};

// ===================
// シーン1: イントロ
// ===================
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleScale = spring({ frame, fps, delay: 15, config: { damping: 10 } });
  const subtitleOpacity = interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: COLORS.darker }}>
      <ThreeCanvas width={width} height={height}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, 3, 5]} intensity={0.5} color={COLORS.secondary} />
        <Logo3D />
      </ThreeCanvas>

      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 180 }}>
        <div style={{ transform: `scale(${titleScale})`, textAlign: "center" }}>
          <h1 style={{
            fontFamily: poppinsFont,
            fontSize: 100,
            fontWeight: 900,
            color: COLORS.light,
            margin: 0,
            textShadow: `0 0 60px ${COLORS.primary}`,
          }}>
            REMOTION
          </h1>
          <div style={{
            fontFamily: interFont,
            fontSize: 22,
            color: COLORS.accent,
            opacity: subtitleOpacity,
            letterSpacing: 8,
            marginTop: 10,
          }}>
            PROGRAMMATIC VIDEO
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン2: 機能紹介
// ===================
const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: "🎬", label: "Three.js 3D", color: COLORS.primary },
    { icon: "✨", label: "Lottie", color: COLORS.secondary },
    { icon: "🎨", label: "Light Leaks", color: COLORS.accent },
  ];

  return (
    <AbsoluteFill style={{
      background: `radial-gradient(ellipse at center, #1e1b4b 0%, ${COLORS.darker} 70%)`,
      justifyContent: "center",
      alignItems: "center",
    }}>
      <div style={{ display: "flex", gap: 50 }}>
        {features.map((f, i) => {
          const delay = i * 12;
          const scale = spring({ frame, fps, delay, config: { damping: 12 } });
          const float = Math.sin(frame * 0.04 + i * 2) * 8;

          return (
            <div
              key={f.label}
              style={{
                textAlign: "center",
                transform: `scale(${scale}) translateY(${float}px)`,
              }}
            >
              <div style={{
                width: 140,
                height: 140,
                borderRadius: 24,
                background: `linear-gradient(135deg, ${f.color}30, ${f.color}10)`,
                border: `2px solid ${f.color}50`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 60,
                boxShadow: `0 20px 60px ${f.color}30`,
              }}>
                {f.icon}
              </div>
              <div style={{
                fontFamily: interFont,
                fontSize: 18,
                color: COLORS.light,
                marginTop: 16,
                fontWeight: 600,
              }}>
                {f.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン3: データビジュアライゼーション
// ===================
const DataVizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bars = [
    { label: "React", value: 90, color: COLORS.primary },
    { label: "TypeScript", value: 85, color: COLORS.secondary },
    { label: "Animation", value: 95, color: COLORS.accent },
    { label: "3D", value: 75, color: COLORS.purple },
  ];

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(180deg, ${COLORS.darker} 0%, #0c1222 100%)`,
      justifyContent: "center",
      alignItems: "center",
    }}>
      <div style={{ width: 700 }}>
        <h2 style={{
          fontFamily: poppinsFont,
          fontSize: 36,
          color: COLORS.light,
          marginBottom: 40,
          textAlign: "center",
        }}>
          Full Control
        </h2>
        {bars.map((bar, i) => {
          const delay = 10 + i * 8;
          const progress = spring({ frame, fps, delay, config: { damping: 20 } });
          const width = bar.value * progress;

          return (
            <div key={bar.label} style={{ marginBottom: 24 }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                fontFamily: interFont,
                fontSize: 16,
                color: COLORS.muted,
              }}>
                <span>{bar.label}</span>
                <span>{Math.round(width)}%</span>
              </div>
              <div style={{
                height: 12,
                background: "rgba(255,255,255,0.1)",
                borderRadius: 6,
                overflow: "hidden",
              }}>
                <div style={{
                  height: "100%",
                  width: `${width}%`,
                  background: `linear-gradient(90deg, ${bar.color}, ${bar.color}aa)`,
                  borderRadius: 6,
                  boxShadow: `0 0 20px ${bar.color}60`,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン4: パララックス
// ===================
const ParallaxScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const textScale = spring({ frame, fps, delay: 15, config: { damping: 12 } });

  // パーティクル
  const particles = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      x: (i * 137.5) % width,
      y: (i * 241.7) % height,
      size: 2 + (i % 5) * 2,
      speed: 0.3 + (i % 3) * 0.4,
      color: i % 3 === 0 ? COLORS.primary : i % 3 === 1 ? COLORS.secondary : COLORS.accent,
    }));
  }, [width, height]);

  return (
    <AbsoluteFill style={{ background: COLORS.darker, overflow: "hidden" }}>
      {/* パーティクル */}
      {particles.map((p) => {
        const offsetX = (frame * p.speed) % width;
        const x = (p.x + offsetX) % width;
        const y = p.y + Math.sin(frame * 0.03 + p.x * 0.01) * 20;
        const opacity = 0.3 + Math.sin(frame * 0.05 + p.y * 0.01) * 0.2;

        return (
          <div
            key={`p-${p.x.toFixed(0)}-${p.y.toFixed(0)}`}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              opacity,
              filter: `blur(${p.size / 4}px)`,
            }}
          />
        );
      })}

      {/* テキスト */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `scale(${textScale})`, textAlign: "center" }}>
          <div style={{
            fontFamily: poppinsFont,
            fontSize: 56,
            fontWeight: 800,
            color: COLORS.light,
            textShadow: `0 0 40px ${COLORS.primary}`,
          }}>
            Depth & Motion
          </div>
          <div style={{
            fontFamily: interFont,
            fontSize: 20,
            color: COLORS.muted,
            marginTop: 16,
          }}>
            Multi-layer parallax effects
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン5: フィナーレ
// ===================
const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, delay: 10, config: { damping: 10 } });
  const glow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.5, 1]);

  return (
    <AbsoluteFill style={{ background: COLORS.darker }}>
      {/* 背景グロー */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(circle at 50% 50%, ${COLORS.primary}30 0%, transparent 50%)`,
      }} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `scale(${scale})`, textAlign: "center" }}>
          <div style={{
            fontFamily: poppinsFont,
            fontSize: 90,
            fontWeight: 900,
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary}, ${COLORS.accent})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: `drop-shadow(0 0 ${40 * glow}px ${COLORS.primary})`,
          }}>
            REMOTION
          </div>
          <div style={{
            fontFamily: interFont,
            fontSize: 24,
            color: COLORS.muted,
            marginTop: 20,
            letterSpacing: 4,
          }}>
            EVERYTHING IS PROGRAMMABLE
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// 字幕マネージャー
// ===================
const SubtitleManager: React.FC<{ narrationData: NarrationData }> = ({ narrationData }) => {
  const frame = useCurrentFrame();

  return (
    <>
      {narrationData.segments.map((segment) => {
        const isActive = frame >= segment.startFrame && frame <= segment.endFrame;
        const duration = segment.endFrame - segment.startFrame;
        const progress = isActive ? (frame - segment.startFrame) / duration : 0;

        return (
          <Subtitle
            key={segment.id}
            text={segment.text}
            isActive={isActive}
            progress={progress}
          />
        );
      })}
    </>
  );
};

// ===================
// タイミング設定
// ===================
// 曲の自然な終わり（183.72秒 - 158秒 = 25.72秒 = 772フレーム）
const END_FRAME = 772;

// ===================
// メインコンポジション
// ===================
export const NarratedShowcase: React.FC<{
  narrationData?: NarrationData;
  showNarration?: boolean;
}> = ({
  narrationData = DEFAULT_NARRATION,
  showNarration = true,
}) => {
  // 分割ナレーションの開始タイミング（ビートにスナップ済み）
  // intro: フレーム0から開始
  const scene2Start = 145;  // features: ビート14
  const scene3Start = 314;  // dataviz: ビート30
  const scene4Start = 427;  // parallax: ビート41
  const scene5Start = 536;  // finale: ビート51

  // シーン間のトランジション時間（少し手前から開始してスムーズに）
  const transitionBuffer = 15;

  return (
    <>
      {/* 分割ナレーション音声（各セグメントをビートに合わせて再生） */}
      {showNarration && (
        <>
          <Sequence from={0}>
            <Audio src={staticFile("narration-intro.mp3")} volume={0.9} />
          </Sequence>
          <Sequence from={scene2Start}>
            <Audio src={staticFile("narration-features.mp3")} volume={0.9} />
          </Sequence>
          <Sequence from={scene3Start}>
            <Audio src={staticFile("narration-dataviz.mp3")} volume={0.9} />
          </Sequence>
          <Sequence from={scene4Start}>
            <Audio src={staticFile("narration-parallax.mp3")} volume={0.9} />
          </Sequence>
          <Sequence from={scene5Start}>
            <Audio src={staticFile("narration-finale.mp3")} volume={0.9} />
          </Sequence>
        </>
      )}

      {/* BGM（曲の終盤を切り出したファイルを使用） */}
      <Audio
        src={staticFile("bgm-ending.mp3")}
        volume={0.18}
      />

      {/* シーン1: イントロ (0〜シーン2開始まで) - ビートにスナップ */}
      <Sequence from={0} durationInFrames={scene2Start}>
        <IntroScene />
      </Sequence>

      {/* Light Leak トランジション (シーン1→2) */}
      <Sequence from={scene2Start - transitionBuffer} durationInFrames={transitionBuffer * 2}>
        <LightLeak seed={1} hueShift={260} />
      </Sequence>

      {/* シーン2: 機能紹介 - ビートにスナップ */}
      <Sequence from={scene2Start} durationInFrames={scene3Start - scene2Start}>
        <FeaturesScene />
      </Sequence>

      {/* シーン3: データビジュアライゼーション - ビートにスナップ */}
      <Sequence from={scene3Start} durationInFrames={scene4Start - scene3Start}>
        <DataVizScene />
      </Sequence>

      {/* シーン4: パララックス - ビートにスナップ */}
      <Sequence from={scene4Start} durationInFrames={scene5Start - scene4Start}>
        <ParallaxScene />
      </Sequence>

      {/* Light Leak トランジション (シーン4→5) */}
      <Sequence from={scene5Start - transitionBuffer} durationInFrames={transitionBuffer * 2}>
        <LightLeak seed={2} hueShift={320} />
      </Sequence>

      {/* シーン5: フィナーレ - ビートにスナップ、終了は8ビート区切り */}
      <Sequence from={scene5Start} durationInFrames={END_FRAME - scene5Start}>
        <FinaleScene />
      </Sequence>

      {/* 字幕オーバーレイ (常に表示) */}
      <AbsoluteFill style={{ zIndex: 100 }}>
        <SubtitleManager narrationData={narrationData} />
      </AbsoluteFill>
    </>
  );
};
