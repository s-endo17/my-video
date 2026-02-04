import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";
import { LightLeak } from "@remotion/light-leaks";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import { linearTiming, springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// フォントのロード
const { fontFamily: interFont } = loadInter();
const { fontFamily: poppinsFont } = loadPoppins();
const { fontFamily: monoFont } = loadSpaceMono();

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
  dark: "#0f172a",
  darker: "#020617",
  light: "#f8fafc",
  muted: "#94a3b8",
};

// ===================
// 3Dシーン: 回転するジオメトリ
// ===================
const Floating3DGeometry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rotationY = frame * 0.015;
  const rotationX = frame * 0.008;
  const floatY = Math.sin(frame * 0.05) * 0.3;

  const scale = spring({
    frame,
    fps,
    delay: 10,
    config: { damping: 12 },
  });

  const orbitColors = [COLORS.secondary, COLORS.accent, COLORS.purple, COLORS.orange, COLORS.emerald, COLORS.primary];

  return (
    <group scale={scale} position={[0, floatY, 0]}>
      {/* メインのトーラスノット */}
      <mesh rotation={[rotationX, rotationY, 0]}>
        <torusKnotGeometry args={[1, 0.35, 128, 32]} />
        <meshStandardMaterial
          color={COLORS.primary}
          metalness={0.8}
          roughness={0.2}
          emissive={COLORS.primary}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* 周囲を回る小さな球体 */}
      {orbitColors.map((color, i) => {
        const angle = (i / 6) * Math.PI * 2 + frame * 0.02;
        const orbitRadius = 2.5;
        const x = Math.cos(angle) * orbitRadius;
        const z = Math.sin(angle) * orbitRadius;
        const y = Math.sin(angle * 2 + frame * 0.03) * 0.5;

        return (
          <mesh key={`orbit-${color}`} position={[x, y, z]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const Scene3DIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const titleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [30, 60], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.darker }}>
      {/* 3Dキャンバス */}
      <ThreeCanvas width={width} height={height}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color={COLORS.secondary} />
        <pointLight position={[5, -5, -5]} intensity={0.5} color={COLORS.accent} />
        <Floating3DGeometry />
      </ThreeCanvas>

      {/* オーバーレイUI */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 80,
        }}
      >
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontFamily: poppinsFont,
              fontSize: 72,
              fontWeight: 800,
              color: COLORS.light,
              margin: 0,
              textShadow: `0 0 60px ${COLORS.primary}`,
            }}
          >
            REMOTION
          </h1>
          <div
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              color: COLORS.accent,
              marginTop: 12,
              opacity: subtitleOpacity,
              letterSpacing: 4,
            }}
          >
            PROGRAMMATIC VIDEO ENGINE
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// 文字ごとアニメーション
// ===================
const AnimatedCharacter: React.FC<{
  char: string;
  index: number;
  totalChars: number;
}> = ({ char, index, totalChars }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = index * 3;

  const progress = spring({
    frame,
    fps,
    delay,
    config: { damping: 15, stiffness: 120 },
  });

  const y = interpolate(progress, [0, 1], [80, 0]);
  const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.8, 1]);
  const rotation = interpolate(progress, [0, 1], [-20, 0]);

  // ウェーブエフェクト
  const wave = Math.sin((frame - delay) * 0.1 + index * 0.3) * 3;

  // 色のグラデーション
  const hue = interpolate(index, [0, totalChars], [250, 320]);
  const color = `hsl(${hue}, 80%, 70%)`;

  return (
    <span
      style={{
        display: "inline-block",
        transform: `translateY(${y + wave}px) rotate(${rotation}deg)`,
        opacity,
        color,
        textShadow: `0 0 20px ${color}`,
      }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  );
};

const WaveTextScene: React.FC = () => {
  const frame = useCurrentFrame();
  const text1 = "React で作る";
  const text2 = "映像革命";

  const line2Delay = 45;
  const line2Progress = interpolate(frame, [line2Delay, line2Delay + 20], [0, 1], {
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
      {/* 背景のグリッド */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          opacity: 0.5,
        }}
      />

      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 64, fontWeight: 700 }}>
          {text1.split("").map((char, i) => (
            <AnimatedCharacter
              key={`l1-${char.charCodeAt(0)}-${i}`}
              char={char}
              index={i}
              totalChars={text1.length}
            />
          ))}
        </div>

        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            marginTop: 20,
            opacity: line2Progress,
          }}
        >
          {text2.split("").map((char, i) => (
            <AnimatedCharacter
              key={`l2-${char.charCodeAt(0)}-${i}`}
              char={char}
              index={i + text1.length + 5}
              totalChars={text2.length}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// データビジュアライゼーション
// ===================
const AnimatedBar: React.FC<{
  value: number;
  maxValue: number;
  label: string;
  color: string;
  delay: number;
  index: number;
}> = ({ value, maxValue, label, color, delay, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    delay,
    config: { damping: 20, stiffness: 100 },
  });

  const width = interpolate(progress, [0, 1], [0, (value / maxValue) * 100]);
  const labelOpacity = interpolate(frame, [delay + 15, delay + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // グロー効果
  const glowIntensity = interpolate(
    Math.sin(frame * 0.1 + index),
    [-1, 1],
    [0.3, 0.6]
  );

  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          fontFamily: interFont,
          fontSize: 16,
          color: COLORS.muted,
          opacity: labelOpacity,
        }}
      >
        <span>{label}</span>
        <span style={{ color: COLORS.light, fontWeight: 600 }}>
          {Math.round(width)}%
        </span>
      </div>
      <div
        style={{
          height: 24,
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${width}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${color}, ${color}dd)`,
            borderRadius: 12,
            boxShadow: `0 0 ${20 * glowIntensity}px ${color}`,
          }}
        />
      </div>
    </div>
  );
};

const DataVizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    delay: 0,
    config: { damping: 15 },
  });

  const data = [
    { label: "パフォーマンス", value: 95, color: COLORS.primary },
    { label: "カスタマイズ性", value: 100, color: COLORS.secondary },
    { label: "学習コスト", value: 75, color: COLORS.accent },
    { label: "エコシステム", value: 88, color: COLORS.purple },
    { label: "開発体験", value: 92, color: COLORS.emerald },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.darker} 0%, #0c1222 100%)`,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <div style={{ width: "100%", maxWidth: 700, zIndex: 1 }}>
        <h2
          style={{
            fontFamily: poppinsFont,
            fontSize: 48,
            fontWeight: 700,
            color: COLORS.light,
            marginBottom: 50,
            textAlign: "center",
            transform: `scale(${titleProgress})`,
          }}
        >
          Remotion スコアカード
        </h2>

        {data.map((item, i) => (
          <AnimatedBar
            key={item.label}
            {...item}
            maxValue={100}
            delay={i * 12 + 20}
            index={i}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// パララックスシーン
// ===================
const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  speed: number;
  opacity?: number;
}> = ({ children, speed, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const x = frame * speed;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translateX(${x}px)`,
        opacity,
      }}
    >
      {children}
    </div>
  );
};

const ParticleField: React.FC<{
  count: number;
  color: string;
  size: number;
  speed: number;
  seed: number;
}> = ({ count, color, size, speed, seed }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const baseX = ((seed * 137.5 + i * 89.3) % 1) * width * 1.5;
      const baseY = ((seed * 241.7 + i * 173.1) % 1) * height;
      return { baseX, baseY, phaseOffset: i * 0.5 };
    });
  }, [count, seed, width, height]);

  return (
    <>
      {particles.map((p) => {
        const x = (p.baseX - frame * speed) % (width * 1.5);
        const adjustedX = x < 0 ? x + width * 1.5 : x;
        const y = p.baseY + Math.sin(frame * 0.03 + p.phaseOffset) * 30;
        const pulseOpacity = 0.3 + Math.sin(frame * 0.05 + p.phaseOffset) * 0.2;

        return (
          <div
            key={`p-${seed}-${p.baseX.toFixed(2)}-${p.baseY.toFixed(2)}`}
            style={{
              position: "absolute",
              left: adjustedX,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              opacity: pulseOpacity,
              filter: `blur(${size / 4}px)`,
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

  const textScale = spring({
    frame,
    fps,
    delay: 20,
    config: { damping: 12 },
  });

  const glowPulse = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [0.5, 1]
  );

  return (
    <AbsoluteFill style={{ background: COLORS.darker, overflow: "hidden" }}>
      {/* 遠景パーティクル */}
      <ParallaxLayer speed={0.3} opacity={0.4}>
        <ParticleField count={30} color={COLORS.primary} size={4} speed={0.3} seed={1} />
      </ParallaxLayer>

      {/* 中景パーティクル */}
      <ParallaxLayer speed={0.8} opacity={0.6}>
        <ParticleField count={20} color={COLORS.secondary} size={8} speed={0.8} seed={2} />
      </ParallaxLayer>

      {/* 近景パーティクル */}
      <ParallaxLayer speed={1.5} opacity={0.8}>
        <ParticleField count={15} color={COLORS.accent} size={12} speed={1.5} seed={3} />
      </ParallaxLayer>

      {/* 中央のテキスト */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${textScale})`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 56,
              fontWeight: 800,
              color: COLORS.light,
              textShadow: `0 0 ${60 * glowPulse}px ${COLORS.primary}`,
            }}
          >
            無限のレイヤー
          </div>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 24,
              color: COLORS.muted,
              marginTop: 20,
            }}
          >
            パララックス × パーティクル
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// 3Dカード回転フィーチャー
// ===================
const Feature3DCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  delay: number;
  index: number;
  color: string;
}> = ({ icon, title, description, delay, index, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    delay,
    config: { damping: 15, stiffness: 80 },
  });

  // 3D回転
  const rotateY = interpolate(progress, [0, 1], [90, 0]);
  const translateZ = interpolate(progress, [0, 1], [-100, 0]);
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0.5, 1]);

  // ホバー風のエフェクト
  const floatY = Math.sin(frame * 0.05 + index * 2) * 5;

  return (
    <div
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        style={{
          width: 260,
          padding: 28,
          background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)`,
          backdropFilter: "blur(20px)",
          borderRadius: 20,
          border: `1px solid ${color}33`,
          transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px) translateY(${floatY}px)`,
          opacity,
          boxShadow: `0 20px 60px ${color}22, inset 0 1px 0 rgba(255,255,255,0.1)`,
        }}
      >
        <div
          style={{
            fontSize: 48,
            marginBottom: 16,
            filter: `drop-shadow(0 0 10px ${color})`,
          }}
        >
          {icon}
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 20,
            fontWeight: 700,
            color: COLORS.light,
            marginBottom: 10,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: interFont,
            fontSize: 14,
            color: COLORS.muted,
            lineHeight: 1.5,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
};

const Features3DScene: React.FC = () => {
  const features = [
    {
      icon: "🚀",
      title: "超高速レンダリング",
      description: "並列処理で従来の10倍速",
      color: COLORS.primary,
    },
    {
      icon: "🎨",
      title: "Reactの力",
      description: "使い慣れた技術スタックで",
      color: COLORS.secondary,
    },
    {
      icon: "📊",
      title: "データ駆動",
      description: "APIから動的に動画生成",
      color: COLORS.accent,
    },
    {
      icon: "🔧",
      title: "無限の拡張性",
      description: "Three.js, D3, 何でも統合",
      color: COLORS.purple,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 30% 30%, #1e1b4b 0%, ${COLORS.darker} 60%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 背景のグロー */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          background: `radial-gradient(circle, ${COLORS.primary}33 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 30,
          zIndex: 1,
        }}
      >
        {features.map((feature, i) => (
          <Feature3DCard
            key={feature.title}
            {...feature}
            delay={i * 15}
            index={i}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// グランドフィナーレ
// ===================
const GrandFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // メインテキストのアニメーション
  const mainProgress = spring({
    frame,
    fps,
    delay: 15,
    config: { damping: 10 },
  });

  const mainScale = interpolate(mainProgress, [0, 1], [0.5, 1]);
  const mainRotation = interpolate(mainProgress, [0, 1], [-10, 0]);

  // グローのパルス
  const glowIntensity = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [0.5, 1]
  );

  // 放射状パーティクル
  const rays = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      length: 150 + (i % 3) * 100,
      width: 2 + (i % 2) * 2,
      delay: i * 2,
    }));
  }, []);

  // リングエフェクト
  const ringProgress1 = spring({
    frame,
    fps,
    delay: 30,
    config: { damping: 20 },
  });

  const ringProgress2 = spring({
    frame,
    fps,
    delay: 45,
    config: { damping: 20 },
  });

  // CTA のアニメーション
  const ctaOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaY = interpolate(frame, [80, 110], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ background: COLORS.darker }}>
      {/* 背景グラデーション */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 50% 50%, ${COLORS.primary}22 0%, transparent 50%),
            radial-gradient(circle at 30% 70%, ${COLORS.secondary}22 0%, transparent 40%),
            radial-gradient(circle at 70% 30%, ${COLORS.accent}22 0%, transparent 40%)
          `,
        }}
      />

      {/* 放射状の光線 */}
      {rays.map((ray) => {
        const rayProgress = interpolate(
          frame,
          [ray.delay, ray.delay + 30],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const x1 = width / 2;
        const y1 = height / 2;
        const x2 = x1 + Math.cos(ray.angle + frame * 0.005) * ray.length * rayProgress;
        const y2 = y1 + Math.sin(ray.angle + frame * 0.005) * ray.length * rayProgress;

        const rayOpacity = interpolate(rayProgress, [0, 0.5, 1], [0, 0.4, 0.2]);
        const colorIndex = Math.round(ray.angle * 3 / (Math.PI * 2)) % 3;
        const strokeColor = colorIndex === 0 ? COLORS.primary : colorIndex === 1 ? COLORS.secondary : COLORS.accent;

        return (
          <svg
            key={`ray-${ray.angle.toFixed(4)}`}
            role="img"
            aria-label="decorative ray"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={strokeColor}
              strokeWidth={ray.width}
              opacity={rayOpacity}
            />
          </svg>
        );
      })}

      {/* リングエフェクト */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 400 * ringProgress1,
            height: 400 * ringProgress1,
            border: `2px solid ${COLORS.primary}`,
            borderRadius: "50%",
            opacity: 1 - ringProgress1 * 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500 * ringProgress2,
            height: 500 * ringProgress2,
            border: `1px solid ${COLORS.secondary}`,
            borderRadius: "50%",
            opacity: 1 - ringProgress2 * 0.8,
          }}
        />
      </AbsoluteFill>

      {/* メインコンテンツ */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${mainScale}) rotate(${mainRotation}deg)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 80,
              fontWeight: 900,
              background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary}, ${COLORS.accent})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: `drop-shadow(0 0 ${40 * glowIntensity}px ${COLORS.primary})`,
            }}
          >
            CREATE
          </div>
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 80,
              fontWeight: 900,
              color: COLORS.light,
              marginTop: -10,
              textShadow: `0 0 ${30 * glowIntensity}px ${COLORS.accent}`,
            }}
          >
            MAGIC
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            position: "absolute",
            bottom: 100,
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              color: COLORS.muted,
              letterSpacing: 2,
            }}
          >
            npm create video@latest
          </div>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 16,
              color: COLORS.accent,
              marginTop: 12,
            }}
          >
            remotion.dev
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// BGM コンポーネント
// ===================
const BackgroundMusic: React.FC<{
  src: string;
  volume?: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
}> = ({ src, volume = 0.5, fadeInDuration = 30, fadeOutDuration = 60 }) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <Audio
      src={src}
      volume={(f) => {
        // フェードイン
        if (f < fadeInDuration) {
          return interpolate(f, [0, fadeInDuration], [0, volume], {
            extrapolateRight: "clamp",
          });
        }
        // フェードアウト
        if (f > durationInFrames - fadeOutDuration) {
          return interpolate(
            f,
            [durationInFrames - fadeOutDuration, durationInFrames],
            [volume, 0],
            { extrapolateLeft: "clamp" }
          );
        }
        return volume;
      }}
      loop
    />
  );
};

// ===================
// メインコンポジション
// ===================
export const MyComposition: React.FC = () => {
  // BGMを使用する場合は以下のコメントを外して、public/bgm.mp3 を配置してください
  // const hasBgm = true;
  const hasBgm = false;

  return (
    <>
      {/* BGM - public/bgm.mp3 を配置すると音楽が再生されます */}
      {hasBgm && (
        <BackgroundMusic
          src={staticFile("bgm.mp3")}
          volume={0.4}
          fadeInDuration={30}
          fadeOutDuration={90}
        />
      )}

      <TransitionSeries>
      {/* シーン1: 3Dイントロ */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <Scene3DIntro />
      </TransitionSeries.Sequence>

      {/* Light Leak トランジション */}
      <TransitionSeries.Overlay durationInFrames={40}>
        <LightLeak seed={1} hueShift={260} />
      </TransitionSeries.Overlay>

      {/* シーン2: 文字アニメーション */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <WaveTextScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 20 })}
      />

      {/* シーン3: データビジュアライゼーション */}
      <TransitionSeries.Sequence durationInFrames={180}>
        <DataVizScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 25 })}
      />

      {/* シーン4: パララックス */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <ParallaxScene />
      </TransitionSeries.Sequence>

      {/* Light Leak トランジション */}
      <TransitionSeries.Overlay durationInFrames={35}>
        <LightLeak seed={3} hueShift={320} />
      </TransitionSeries.Overlay>

      {/* シーン5: 3Dカードフィーチャー */}
      <TransitionSeries.Sequence durationInFrames={180}>
        <Features3DScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 30 })}
      />

      {/* シーン6: グランドフィナーレ */}
      <TransitionSeries.Sequence durationInFrames={180}>
        <GrandFinale />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    </>
  );
};
