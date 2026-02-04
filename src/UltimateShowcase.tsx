/**
 * ULTIMATE SHOWCASE - Remotion全機能デモ
 *
 * 使用機能:
 * - Three.js 3D
 * - Light Leaks
 * - Lottieアニメーション
 * - SVGチャート（D3風）
 * - パララックス
 * - パーティクルシステム
 * - テキストアニメーション（タイプライター、ウェーブ）
 * - トランジション（Fade, Slide, Wipe, Flip）
 * - スプリング/イージングアニメーション
 * - BGM（フェードイン/アウト）
 * - Google Fonts
 * - パラメータ化（Zod）
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";
import { LightLeak } from "@remotion/light-leaks";
import { Lottie, type LottieAnimationData } from "@remotion/lottie";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import { linearTiming, springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { flip } from "@remotion/transitions/flip";
import { wipe } from "@remotion/transitions/wipe";
import { useEffect, useMemo, useState } from "react";
import {
    AbsoluteFill,
    continueRender,
    delayRender,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";
import { z } from "zod";

// フォント
const { fontFamily: interFont } = loadInter();
const { fontFamily: poppinsFont } = loadPoppins();
const { fontFamily: monoFont } = loadSpaceMono();

// ===================
// パラメータスキーマ（Zod）
// ===================
export const showcaseSchema = z.object({
  title: z.string().default("REMOTION"),
  subtitle: z.string().default("Ultimate Showcase"),
  accentColor: z.string().default("#6366f1"),
  showBgm: z.boolean().default(false),
});

type ShowcaseProps = z.infer<typeof showcaseSchema>;

// ===================
// カラーパレット
// ===================
const COLORS = {
  primary: "#6366f1",
  secondary: "#ec4899",
  accent: "#06b6d4",
  purple: "#8b5cf6",
  orange: "#f97316",
  emerald: "#10b981",
  yellow: "#eab308",
  red: "#ef4444",
  dark: "#0f172a",
  darker: "#020617",
  light: "#f8fafc",
  muted: "#94a3b8",
};

// ===================
// BGMコンポーネント
// ===================
const BackgroundMusic: React.FC<{ volume?: number }> = ({ volume = 0.3 }) => {
  const { durationInFrames } = useVideoConfig();
  const fadeIn = 45;
  const fadeOut = 90;

  return (
    <Audio
      src={staticFile("bgm.mp3")}
      volume={(f) => {
        if (f < fadeIn) {
          return interpolate(f, [0, fadeIn], [0, volume], { extrapolateRight: "clamp" });
        }
        if (f > durationInFrames - fadeOut) {
          return interpolate(f, [durationInFrames - fadeOut, durationInFrames], [volume, 0], {
            extrapolateLeft: "clamp",
          });
        }
        return volume;
      }}
      loop
    />
  );
};

// ===================
// Lottieアニメーション
// ===================
const LottieAnimation: React.FC<{
  url: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({ url, width = 300, height = 300, style }) => {
  const [handle] = useState(() => delayRender("Loading Lottie"));
  const [animationData, setAnimationData] = useState<LottieAnimationData | null>(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setAnimationData(data);
        continueRender(handle);
      })
      .catch((err) => {
        console.error("Lottie load error:", err);
        continueRender(handle); // Continue anyway to not block
      });
  }, [handle, url]);

  if (!animationData) return null;

  return <Lottie animationData={animationData} style={{ width, height, ...style }} />;
};

// ===================
// 3D回転ジオメトリ
// ===================
const Rotating3DShape: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, delay: 10, config: { damping: 12 } });
  const rotY = frame * 0.02;
  const rotX = frame * 0.01;
  const floatY = Math.sin(frame * 0.05) * 0.2;

  return (
    <group scale={scale} position={[0, floatY, 0]}>
      <mesh rotation={[rotX, rotY, 0]}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
          color={COLORS.primary}
          metalness={0.9}
          roughness={0.1}
          emissive={COLORS.primary}
          emissiveIntensity={0.4}
        />
      </mesh>
      {/* 軌道上の球体 */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i / 8) * Math.PI * 2 + frame * 0.015;
        const radius = 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 0.5;
        const colors = [COLORS.secondary, COLORS.accent, COLORS.purple, COLORS.orange,
                       COLORS.emerald, COLORS.yellow, COLORS.red, COLORS.primary];
        return (
          <mesh key={`orb-${colors[i]}`} position={[x, y, z]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={colors[i]} emissive={colors[i]} emissiveIntensity={0.6} />
          </mesh>
        );
      })}
    </group>
  );
};

// ===================
// シーン1: 3D + Lottie イントロ
// ===================
const Scene3DLottieIntro: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleScale = spring({ frame, fps, delay: 20, config: { damping: 10 } });
  const subtitleOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lottieOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.darker }}>
      {/* 3Dキャンバス */}
      <ThreeCanvas width={width} height={height}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, 3, 5]} intensity={0.6} color={COLORS.secondary} />
        <pointLight position={[5, -3, -5]} intensity={0.6} color={COLORS.accent} />
        <Rotating3DShape />
      </ThreeCanvas>

      {/* タイトル */}
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 120 }}>
        <div style={{ transform: `scale(${titleScale})`, textAlign: "center" }}>
          <h1
            style={{
              fontFamily: poppinsFont,
              fontSize: 90,
              fontWeight: 900,
              color: COLORS.light,
              margin: 0,
              textShadow: `0 0 80px ${COLORS.primary}`,
              letterSpacing: -2,
            }}
          >
            {title}
          </h1>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 24,
              color: COLORS.accent,
              marginTop: 10,
              opacity: subtitleOpacity,
              letterSpacing: 6,
            }}
          >
            {subtitle.toUpperCase()}
          </div>
        </div>
      </AbsoluteFill>

      {/* Lottieアニメーション（コーナー装飾） */}
      <div style={{ position: "absolute", top: 40, right: 40, opacity: lottieOpacity }}>
        <LottieAnimation
          url="https://assets2.lottiefiles.com/packages/lf20_uwR49r.json"
          width={120}
          height={120}
        />
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン2: SVGパイチャートアニメーション
// ===================
const AnimatedPieChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const data = [
    { label: "React", value: 35, color: COLORS.primary },
    { label: "Three.js", value: 25, color: COLORS.secondary },
    { label: "Animation", value: 20, color: COLORS.accent },
    { label: "Audio", value: 12, color: COLORS.purple },
    { label: "Other", value: 8, color: COLORS.orange },
  ];

  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 140;
  const cx = 200;
  const cy = 200;

  let currentAngle = -90; // Start from top

  const progress = spring({ frame, fps, delay: 20, config: { damping: 20 } });

  return (
    <svg width={400} height={400} role="img" aria-label="Pie chart">
      {data.map((segment, i) => {
        const segmentAngle = (segment.value / total) * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + segmentAngle * progress;
        currentAngle += segmentAngle;

        const startRad = (startAngle * Math.PI) / 180;
        const endRad = (endAngle * Math.PI) / 180;

        const x1 = cx + radius * Math.cos(startRad);
        const y1 = cy + radius * Math.sin(startRad);
        const x2 = cx + radius * Math.cos(endRad);
        const y2 = cy + radius * Math.sin(endRad);

        const largeArc = segmentAngle * progress > 180 ? 1 : 0;

        const delay = i * 8;
        const segmentOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

        return (
          <g key={segment.label}>
            <path
              d={d}
              fill={segment.color}
              opacity={segmentOpacity}
              style={{
                filter: `drop-shadow(0 0 10px ${segment.color})`,
              }}
            />
          </g>
        );
      })}
      {/* 中央の円（ドーナツ効果） */}
      <circle cx={cx} cy={cy} r={70} fill={COLORS.darker} />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={COLORS.light}
        fontSize={24}
        fontFamily={poppinsFont}
        fontWeight={700}
      >
        100%
      </text>
    </svg>
  );
};

const ChartScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 15 } });

  const data = [
    { label: "React", value: 35, color: COLORS.primary },
    { label: "Three.js", value: 25, color: COLORS.secondary },
    { label: "Animation", value: 20, color: COLORS.accent },
    { label: "Audio", value: 12, color: COLORS.purple },
    { label: "Other", value: 8, color: COLORS.orange },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.darker} 0%, #0c1222 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 80 }}>
        {/* パイチャート */}
        <AnimatedPieChart />

        {/* 凡例 */}
        <div>
          <h2
            style={{
              fontFamily: poppinsFont,
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.light,
              marginBottom: 30,
              transform: `scale(${titleScale})`,
            }}
          >
            Tech Stack
          </h2>
          {data.map((item, i) => {
            const delay = 30 + i * 10;
            const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const x = interpolate(frame, [delay, delay + 15], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 16,
                  opacity,
                  transform: `translateX(${x}px)`,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 4,
                    background: item.color,
                    boxShadow: `0 0 10px ${item.color}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: interFont,
                    fontSize: 18,
                    color: COLORS.light,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 16,
                    color: COLORS.muted,
                  }}
                >
                  {item.value}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン3: テキストウェーブ + Lottie
// ===================
const WaveChar: React.FC<{ char: string; index: number; total: number }> = ({ char, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = index * 2;
  const progress = spring({ frame, fps, delay, config: { damping: 12, stiffness: 100 } });

  const y = interpolate(progress, [0, 1], [60, 0]);
  const wave = Math.sin((frame - delay) * 0.12 + index * 0.4) * 4;
  const hue = interpolate(index, [0, total], [260, 340]);
  const color = `hsl(${hue}, 85%, 65%)`;

  return (
    <span
      style={{
        display: "inline-block",
        transform: `translateY(${y + wave}px)`,
        opacity: progress,
        color,
        textShadow: `0 0 20px ${color}`,
      }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  );
};

const TextWaveScene: React.FC = () => {
  const frame = useCurrentFrame();
  const text1 = "プログラマブル";
  const text2 = "ビデオエンジン";

  const lottieOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, #1e1b4b 0%, ${COLORS.darker} 70%)`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: poppinsFont,
      }}
    >
      {/* 背景グリッド */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 56, fontWeight: 700 }}>
          {text1.split("").map((char, i) => (
            <WaveChar key={`t1-${char.charCodeAt(0)}-${i}`} char={char} index={i} total={text1.length} />
          ))}
        </div>
        <div style={{ fontSize: 72, fontWeight: 900, marginTop: 10 }}>
          {text2.split("").map((char, i) => (
            <WaveChar key={`t2-${char.charCodeAt(0)}-${i}`} char={char} index={i + text1.length + 3} total={text2.length} />
          ))}
        </div>
      </div>

      {/* Lottie装飾 */}
      <div style={{ position: "absolute", bottom: 60, left: "50%", transform: "translateX(-50%)", opacity: lottieOpacity }}>
        <LottieAnimation
          url="https://assets3.lottiefiles.com/packages/lf20_UJNc2t.json"
          width={200}
          height={80}
        />
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン4: マルチレイヤーパララックス
// ===================
const ParticleLayer: React.FC<{
  count: number;
  color: string;
  size: number;
  speed: number;
  seed: number;
}> = ({ count, color, size, speed, seed }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      baseX: ((seed * 137.5 + i * 89.3) % 1) * width * 1.5,
      baseY: ((seed * 241.7 + i * 173.1) % 1) * height,
      phase: i * 0.5,
    }));
  }, [count, seed, width, height]);

  return (
    <>
      {particles.map((p) => {
        const x = (p.baseX - frame * speed) % (width * 1.5);
        const adjustedX = x < 0 ? x + width * 1.5 : x;
        const y = p.baseY + Math.sin(frame * 0.03 + p.phase) * 25;
        const pulse = 0.4 + Math.sin(frame * 0.06 + p.phase) * 0.3;

        return (
          <div
            key={`particle-${seed}-${p.baseX.toFixed(1)}-${p.baseY.toFixed(1)}`}
            style={{
              position: "absolute",
              left: adjustedX,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              opacity: pulse,
              filter: `blur(${size / 5}px)`,
            }}
          />
        );
      })}
    </>
  );
};

const ParallaxScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textScale = spring({ frame, fps, delay: 15, config: { damping: 12 } });
  const glow = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.5, 1]);

  return (
    <AbsoluteFill style={{ background: COLORS.darker, overflow: "hidden" }}>
      {/* 3層のパーティクル */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.4 }}>
        <ParticleLayer count={40} color={COLORS.primary} size={4} speed={0.3} seed={1} />
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: 0.6 }}>
        <ParticleLayer count={25} color={COLORS.secondary} size={8} speed={0.7} seed={2} />
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: 0.8 }}>
        <ParticleLayer count={15} color={COLORS.accent} size={14} speed={1.2} seed={3} />
      </div>

      {/* テキスト */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `scale(${textScale})`, textAlign: "center" }}>
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 52,
              fontWeight: 800,
              color: COLORS.light,
              textShadow: `0 0 ${50 * glow}px ${COLORS.primary}`,
            }}
          >
            Infinite Layers
          </div>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 22,
              color: COLORS.muted,
              marginTop: 16,
            }}
          >
            Parallax × Particles × Depth
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン5: 3Dカードグリッド + Lottie
// ===================
const Card3D: React.FC<{
  icon: string;
  title: string;
  desc: string;
  color: string;
  delay: number;
  index: number;
}> = ({ icon, title, desc, color, delay, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame, fps, delay, config: { damping: 15, stiffness: 80 } });
  const rotateY = interpolate(progress, [0, 1], [90, 0]);
  const float = Math.sin(frame * 0.04 + index * 2) * 6;

  return (
    <div style={{ perspective: 1000 }}>
      <div
        style={{
          width: 240,
          padding: 24,
          background: `linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)`,
          backdropFilter: "blur(16px)",
          borderRadius: 16,
          border: `1px solid ${color}40`,
          transform: `rotateY(${rotateY}deg) translateY(${float}px)`,
          opacity: progress,
          boxShadow: `0 20px 50px ${color}25`,
        }}
      >
        <div style={{ fontSize: 44, marginBottom: 12 }}>{icon}</div>
        <div style={{ fontFamily: poppinsFont, fontSize: 18, fontWeight: 700, color: COLORS.light, marginBottom: 8 }}>
          {title}
        </div>
        <div style={{ fontFamily: interFont, fontSize: 13, color: COLORS.muted, lineHeight: 1.5 }}>
          {desc}
        </div>
      </div>
    </div>
  );
};

const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();

  const features = [
    { icon: "🎬", title: "3D Graphics", desc: "Three.js統合", color: COLORS.primary },
    { icon: "✨", title: "Light Leaks", desc: "映画的エフェクト", color: COLORS.secondary },
    { icon: "🎭", title: "Lottie", desc: "After Effects連携", color: COLORS.accent },
    { icon: "📊", title: "Data Viz", desc: "SVG/D3チャート", color: COLORS.purple },
    { icon: "🎵", title: "Audio", desc: "BGM & SFX", color: COLORS.orange },
    { icon: "⚡", title: "Fast Render", desc: "並列処理", color: COLORS.emerald },
  ];

  const lottieOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 30% 30%, #1e1b4b 0%, ${COLORS.darker} 60%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 背景グロー */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          background: `radial-gradient(circle, ${COLORS.primary}30 0%, transparent 70%)`,
          filter: "blur(80px)",
        }}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, zIndex: 1 }}>
        {features.map((f, i) => (
          <Card3D key={f.title} {...f} delay={i * 10} index={i} />
        ))}
      </div>

      {/* Lottie装飾 */}
      <div style={{ position: "absolute", top: 30, left: 30, opacity: lottieOpacity }}>
        <LottieAnimation
          url="https://assets9.lottiefiles.com/packages/lf20_kkflmtur.json"
          width={100}
          height={100}
        />
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン6: グランドフィナーレ
// ===================
const GrandFinale: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const mainScale = spring({ frame, fps, delay: 10, config: { damping: 10 } });
  const glow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.5, 1]);

  // 放射光線
  const rays = useMemo(() => {
    return Array.from({ length: 32 }).map((_, i) => ({
      angle: (i / 32) * Math.PI * 2,
      length: 120 + (i % 4) * 80,
      width: 1 + (i % 2) * 1.5,
      delay: i * 1.5,
    }));
  }, []);

  // リング
  const ring1 = spring({ frame, fps, delay: 25, config: { damping: 18 } });
  const ring2 = spring({ frame, fps, delay: 40, config: { damping: 18 } });

  const ctaOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.darker }}>
      {/* 背景グラデーション */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 50% 50%, ${COLORS.primary}25 0%, transparent 50%),
            radial-gradient(circle at 30% 70%, ${COLORS.secondary}20 0%, transparent 40%),
            radial-gradient(circle at 70% 30%, ${COLORS.accent}20 0%, transparent 40%)
          `,
        }}
      />

      {/* 光線 */}
      {rays.map((ray) => {
        const progress = interpolate(frame, [ray.delay, ray.delay + 25], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const x1 = width / 2;
        const y1 = height / 2;
        const x2 = x1 + Math.cos(ray.angle + frame * 0.003) * ray.length * progress;
        const y2 = y1 + Math.sin(ray.angle + frame * 0.003) * ray.length * progress;
        const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.35, 0.15]);
        const colorIdx = Math.floor(ray.angle * 3 / (Math.PI * 2)) % 3;
        const stroke = colorIdx === 0 ? COLORS.primary : colorIdx === 1 ? COLORS.secondary : COLORS.accent;

        return (
          <svg
            key={`ray-${ray.angle.toFixed(3)}`}
            role="img"
            aria-label="ray"
            style={{ position: "absolute", width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={ray.width} opacity={opacity} />
          </svg>
        );
      })}

      {/* リング */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 450 * ring1,
            height: 450 * ring1,
            border: `2px solid ${COLORS.primary}`,
            borderRadius: "50%",
            opacity: 1 - ring1 * 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 550 * ring2,
            height: 550 * ring2,
            border: `1px solid ${COLORS.secondary}`,
            borderRadius: "50%",
            opacity: 1 - ring2 * 0.8,
          }}
        />
      </AbsoluteFill>

      {/* メインテキスト */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `scale(${mainScale})`, textAlign: "center" }}>
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 88,
              fontWeight: 900,
              background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary}, ${COLORS.accent})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: `drop-shadow(0 0 ${45 * glow}px ${COLORS.primary})`,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 48,
              fontWeight: 700,
              color: COLORS.light,
              marginTop: 5,
              textShadow: `0 0 ${25 * glow}px ${COLORS.accent}`,
            }}
          >
            ULTIMATE
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            position: "absolute",
            bottom: 90,
            textAlign: "center",
            opacity: ctaOpacity,
          }}
        >
          <div style={{ fontFamily: monoFont, fontSize: 20, color: COLORS.muted, letterSpacing: 2 }}>
            npm create video@latest
          </div>
          <div style={{ fontFamily: interFont, fontSize: 16, color: COLORS.accent, marginTop: 10 }}>
            remotion.dev
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// メインコンポジション
// ===================
export const UltimateShowcase: React.FC<ShowcaseProps> = ({
  title = "REMOTION",
  subtitle = "Ultimate Showcase",
  showBgm = false,
}) => {
  return (
    <>
      {/* BGM */}
      {showBgm && <BackgroundMusic volume={0.35} />}

      <TransitionSeries>
        {/* シーン1: 3D + Lottie イントロ */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene3DLottieIntro title={title} subtitle={subtitle} />
        </TransitionSeries.Sequence>

        {/* Light Leak オーバーレイ */}
        <TransitionSeries.Overlay durationInFrames={40}>
          <LightLeak seed={1} hueShift={260} />
        </TransitionSeries.Overlay>

        {/* シーン2: チャート */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <ChartScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* シーン3: テキストウェーブ */}
        <TransitionSeries.Sequence durationInFrames={140}>
          <TextWaveScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 25 })}
        />

        {/* シーン4: パララックス */}
        <TransitionSeries.Sequence durationInFrames={140}>
          <ParallaxScene />
        </TransitionSeries.Sequence>

        {/* Light Leak オーバーレイ */}
        <TransitionSeries.Overlay durationInFrames={35}>
          <LightLeak seed={3} hueShift={320} />
        </TransitionSeries.Overlay>

        {/* シーン5: フィーチャーグリッド */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <FeaturesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        />

        {/* シーン6: グランドフィナーレ */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <GrandFinale title={title} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
