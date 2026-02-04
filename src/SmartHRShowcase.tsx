/**
 * SmartHR紹介動画
 *
 * SmartHR Design Systemに則った紹介動画
 * - Primary Brand Color: SmartHR Blue #00c4cc
 * - Secondary: Black #23221f, Orange #ff9900, White #ffffff
 * - Extended Colors: Aqua, Sakura, Grass, Sky など
 *
 * コンセプト: だれでも・効率よく・迷わずに
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadNotoSansJP } from "@remotion/google-fonts/NotoSansJP";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { linearTiming, springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { useMemo } from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

// フォント
const { fontFamily: interFont } = loadInter();
const { fontFamily: poppinsFont } = loadPoppins();
const { fontFamily: notoSansFont } = loadNotoSansJP();

// ===================
// SmartHR カラーパレット
// ===================
const SMARTHR_COLORS = {
  // Primary Brand Color
  blue: "#00c4cc",

  // Secondary Brand Colors
  black: "#23221f",
  orange: "#ff9900",
  white: "#ffffff",

  // Extended Colors - Aqua
  aqua01: "#d4f4f5",
  aqua02: "#69d9de",
  aqua03: "#12abb1",
  aqua04: "#0f7f85",

  // Extended Colors - Stone
  stone01: "#f8f7f6",
  stone02: "#edebe6",
  stone03: "#aaa69f",
  stone04: "#4e4c49",

  // Extended Colors - Sakura
  sakura02: "#f8b2e1",
  sakura03: "#d362af",

  // Extended Colors - Grass
  grass02: "#aee26b",
  grass03: "#3dcc65",

  // Extended Colors - Sky
  sky02: "#8fe2fc",
  sky03: "#32b7f0",

  // Extended Colors - Sunlight
  sunlight02: "#ffee11",
  sunlight03: "#ffd74a",
};

// ===================
// SmartHRロゴコンポーネント
// ===================
const SmartHRLogo: React.FC<{
  scale?: number;
  color?: string;
}> = ({ scale = 1, color = SMARTHR_COLORS.blue }) => {
  return (
    <svg
      width={200 * scale}
      height={60 * scale}
      viewBox="0 0 200 60"
      fill="none"
      role="img"
      aria-label="SmartHR Logo"
    >
      {/* ロゴマーク（シンボル） */}
      <g>
        <circle cx="15" cy="30" r="12" fill={color} />
        <circle cx="35" cy="30" r="12" fill={color} opacity="0.7" />
        <circle cx="25" cy="18" r="8" fill={color} opacity="0.5" />
      </g>

      {/* ロゴタイプ */}
      <text
        x="55"
        y="38"
        fontFamily={poppinsFont}
        fontSize="28"
        fontWeight="700"
        fill={color}
      >
        SmartHR
      </text>
    </svg>
  );
};

// ===================
// シーン1: イントロ - ブランド紹介
// ===================
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ロゴアニメーション
  const logoScale = spring({ frame, fps, delay: 10, config: { damping: 12 } });
  const logoY = interpolate(logoScale, [0, 1], [30, 0]);

  // タグラインアニメーション
  const taglineOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // サブテキストアニメーション
  const subOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 背景の波形アニメーション
  const waveOffset = frame * 0.5;

  return (
    <AbsoluteFill style={{ background: SMARTHR_COLORS.white }}>
      {/* 背景の波形デコレーション */}
      <svg
        style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}
        viewBox="0 0 1280 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={`M0,100
             Q${160 + Math.sin(waveOffset * 0.02) * 30},${50 + Math.sin(waveOffset * 0.03) * 20}
             ${320},100
             T${640},100
             T${960},100
             T${1280},100
             V200 H0 Z`}
          fill={SMARTHR_COLORS.aqua01}
        />
        <path
          d={`M0,130
             Q${200 + Math.sin(waveOffset * 0.025) * 20},${80 + Math.cos(waveOffset * 0.02) * 15}
             ${400},130
             T${800},130
             T${1280},130
             V200 H0 Z`}
          fill={SMARTHR_COLORS.blue}
          opacity="0.3"
        />
      </svg>

      {/* メインコンテンツ */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center", transform: `translateY(${logoY}px)` }}>
          {/* SmartHRロゴ */}
          <div style={{ transform: `scale(${logoScale})`, marginBottom: 30 }}>
            <SmartHRLogo scale={2.5} />
          </div>

          {/* タグライン */}
          <div
            style={{
              fontFamily: notoSansFont,
              fontSize: 42,
              fontWeight: 700,
              color: SMARTHR_COLORS.black,
              opacity: taglineOpacity,
              marginBottom: 16,
            }}
          >
            だれでも・効率よく・迷わずに
          </div>

          {/* サブテキスト */}
          <div
            style={{
              fontFamily: notoSansFont,
              fontSize: 22,
              color: SMARTHR_COLORS.stone04,
              opacity: subOpacity,
            }}
          >
            人事労務をラクラクに
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン2: 機能紹介カード
// ===================
const FeatureCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  color: string;
  delay: number;
  index: number;
}> = ({ icon, title, description, color, delay, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, delay, config: { damping: 15 } });
  const float = Math.sin(frame * 0.04 + index * 1.5) * 5;

  return (
    <div
      style={{
        transform: `scale(${scale}) translateY(${float}px)`,
        opacity: scale,
      }}
    >
      <div
        style={{
          width: 220,
          padding: 24,
          background: SMARTHR_COLORS.white,
          borderRadius: 16,
          boxShadow: `0 8px 32px ${color}25`,
          border: `2px solid ${color}30`,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 12,
            background: `${color}15`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 28,
            marginBottom: 16,
          }}
        >
          {icon}
        </div>
        <div
          style={{
            fontFamily: notoSansFont,
            fontSize: 18,
            fontWeight: 700,
            color: SMARTHR_COLORS.black,
            marginBottom: 8,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: notoSansFont,
            fontSize: 13,
            color: SMARTHR_COLORS.stone04,
            lineHeight: 1.5,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
};

const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, delay: 5, config: { damping: 12 } });

  const features = [
    { icon: "📋", title: "入退社手続き", description: "オンラインで完結", color: SMARTHR_COLORS.blue },
    { icon: "📊", title: "年末調整", description: "ペーパーレス対応", color: SMARTHR_COLORS.orange },
    { icon: "🏢", title: "労務管理", description: "一元管理で効率化", color: SMARTHR_COLORS.grass03 },
    { icon: "📈", title: "人事評価", description: "評価プロセス支援", color: SMARTHR_COLORS.sky03 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${SMARTHR_COLORS.stone01} 0%, ${SMARTHR_COLORS.white} 100%)`,
      }}
    >
      {/* 背景のドット模様 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${SMARTHR_COLORS.blue}15 1.5px, transparent 1.5px)`,
          backgroundSize: "30px 30px",
        }}
      />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          {/* セクションタイトル */}
          <div
            style={{
              transform: `scale(${titleScale})`,
              marginBottom: 50,
            }}
          >
            <div
              style={{
                fontFamily: notoSansFont,
                fontSize: 16,
                fontWeight: 600,
                color: SMARTHR_COLORS.blue,
                letterSpacing: 4,
                marginBottom: 8,
              }}
            >
              FEATURES
            </div>
            <div
              style={{
                fontFamily: notoSansFont,
                fontSize: 36,
                fontWeight: 700,
                color: SMARTHR_COLORS.black,
              }}
            >
              すべての人事労務を、ひとつに
            </div>
          </div>

          {/* 機能カード */}
          <div style={{ display: "flex", gap: 24 }}>
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={20 + i * 12} index={i} />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン3: データビジュアライゼーション
// ===================
const AnimatedBar: React.FC<{
  label: string;
  value: number;
  color: string;
  delay: number;
}> = ({ label, value, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame, fps, delay, config: { damping: 20 } });
  const width = value * progress;

  return (
    <div style={{ marginBottom: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: notoSansFont,
            fontSize: 16,
            color: SMARTHR_COLORS.black,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: interFont,
            fontSize: 16,
            fontWeight: 600,
            color: color,
          }}
        >
          {Math.round(width)}%削減
        </span>
      </div>
      <div
        style={{
          height: 16,
          background: SMARTHR_COLORS.stone02,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, ${color}cc)`,
            borderRadius: 8,
            boxShadow: `0 2px 8px ${color}40`,
          }}
        />
      </div>
    </div>
  );
};

const DataVizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, delay: 5, config: { damping: 12 } });
  const cardScale = spring({ frame, fps, delay: 15, config: { damping: 15 } });

  const stats = [
    { label: "書類作業時間", value: 80, color: SMARTHR_COLORS.blue },
    { label: "入力ミス", value: 90, color: SMARTHR_COLORS.orange },
    { label: "問い合わせ対応", value: 60, color: SMARTHR_COLORS.grass03 },
  ];

  return (
    <AbsoluteFill style={{ background: SMARTHR_COLORS.white }}>
      {/* 背景グラデーション */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "50%",
          height: "100%",
          background: `linear-gradient(135deg, ${SMARTHR_COLORS.aqua01} 0%, transparent 70%)`,
        }}
      />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 100 }}>
          {/* 左側: テキスト */}
          <div style={{ transform: `scale(${titleScale})` }}>
            <div
              style={{
                fontFamily: notoSansFont,
                fontSize: 16,
                fontWeight: 600,
                color: SMARTHR_COLORS.blue,
                letterSpacing: 4,
                marginBottom: 16,
              }}
            >
              EFFICIENCY
            </div>
            <div
              style={{
                fontFamily: notoSansFont,
                fontSize: 44,
                fontWeight: 700,
                color: SMARTHR_COLORS.black,
                lineHeight: 1.3,
              }}
            >
              業務効率を
              <br />
              <span style={{ color: SMARTHR_COLORS.blue }}>劇的に</span>改善
            </div>
          </div>

          {/* 右側: グラフ */}
          <div
            style={{
              width: 450,
              padding: 40,
              background: SMARTHR_COLORS.white,
              borderRadius: 20,
              boxShadow: `0 16px 48px ${SMARTHR_COLORS.blue}15`,
              transform: `scale(${cardScale})`,
            }}
          >
            <div
              style={{
                fontFamily: notoSansFont,
                fontSize: 18,
                fontWeight: 600,
                color: SMARTHR_COLORS.black,
                marginBottom: 30,
              }}
            >
              導入効果
            </div>
            {stats.map((stat, i) => (
              <AnimatedBar key={stat.label} {...stat} delay={30 + i * 15} />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// シーン4: 価値提案
// ===================
const ValuePropScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const values = [
    { text: "だれでも", sub: "使いやすいUI", color: SMARTHR_COLORS.blue },
    { text: "効率よく", sub: "業務を自動化", color: SMARTHR_COLORS.orange },
    { text: "迷わずに", sub: "直感的な操作", color: SMARTHR_COLORS.grass03 },
  ];

  // パーティクル
  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      x: (i * 137.5) % width,
      y: (i * 241.7) % height,
      size: 4 + (i % 4) * 3,
      speed: 0.2 + (i % 3) * 0.3,
      colorIndex: i % 3,
    }));
  }, [width, height]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${SMARTHR_COLORS.black} 0%, #1a1918 100%)`,
      }}
    >
      {/* パーティクル */}
      {particles.map((p) => {
        const offsetY = (frame * p.speed) % height;
        const y = (p.y + offsetY) % height;
        const opacity = 0.15 + Math.sin(frame * 0.03 + p.x * 0.01) * 0.1;
        const colors = [SMARTHR_COLORS.blue, SMARTHR_COLORS.orange, SMARTHR_COLORS.aqua02];

        return (
          <div
            key={`p-${p.x.toFixed(0)}-${p.y.toFixed(0)}`}
            style={{
              position: "absolute",
              left: p.x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: colors[p.colorIndex],
              opacity,
              filter: `blur(${p.size / 3}px)`,
            }}
          />
        );
      })}

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 60 }}>
          {values.map((v, i) => {
            const delay = 10 + i * 20;
            const scale = spring({ frame, fps, delay, config: { damping: 12 } });
            const glow = interpolate(Math.sin(frame * 0.06 + i), [-1, 1], [0.5, 1]);

            return (
              <div
                key={v.text}
                style={{
                  textAlign: "center",
                  transform: `scale(${scale})`,
                  opacity: scale,
                }}
              >
                <div
                  style={{
                    fontFamily: notoSansFont,
                    fontSize: 52,
                    fontWeight: 800,
                    color: v.color,
                    marginBottom: 12,
                    textShadow: `0 0 ${30 * glow}px ${v.color}`,
                  }}
                >
                  {v.text}
                </div>
                <div
                  style={{
                    fontFamily: notoSansFont,
                    fontSize: 18,
                    color: SMARTHR_COLORS.stone03,
                  }}
                >
                  {v.sub}
                </div>
              </div>
            );
          })}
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

  const logoScale = spring({ frame, fps, delay: 15, config: { damping: 10 } });
  const taglineOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.95, 1.05]);

  return (
    <AbsoluteFill style={{ background: SMARTHR_COLORS.white }}>
      {/* 背景グラデーション円 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${SMARTHR_COLORS.aqua01} 0%, transparent 70%)`,
        }}
      />

      {/* 装飾リング */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${logoScale * pulse})`,
          width: 400,
          height: 400,
          borderRadius: "50%",
          border: `3px solid ${SMARTHR_COLORS.blue}30`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${logoScale * pulse * 1.2})`,
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: `2px solid ${SMARTHR_COLORS.blue}15`,
        }}
      />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          {/* ロゴ */}
          <div
            style={{
              transform: `scale(${logoScale})`,
              marginBottom: 40,
            }}
          >
            <SmartHRLogo scale={3} />
          </div>

          {/* タグライン */}
          <div
            style={{
              fontFamily: notoSansFont,
              fontSize: 32,
              fontWeight: 700,
              color: SMARTHR_COLORS.black,
              opacity: taglineOpacity,
              marginBottom: 16,
            }}
          >
            すべての人が働きやすい社会へ
          </div>

          {/* CTA */}
          <div
            style={{
              opacity: ctaOpacity,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "16px 48px",
                background: SMARTHR_COLORS.blue,
                borderRadius: 50,
                fontFamily: notoSansFont,
                fontSize: 18,
                fontWeight: 600,
                color: SMARTHR_COLORS.white,
                boxShadow: `0 8px 24px ${SMARTHR_COLORS.blue}40`,
              }}
            >
              smarthr.jp で詳しく見る
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===================
// メインコンポジション
// ===================
export const SmartHRShowcase: React.FC = () => {
  return (
    <TransitionSeries>
      {/* シーン1: イントロ */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <IntroScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 20 })}
      />

      {/* シーン2: 機能紹介 */}
      <TransitionSeries.Sequence durationInFrames={180}>
        <FeaturesScene />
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
        presentation={fade()}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 25 })}
      />

      {/* シーン4: 価値提案 */}
      <TransitionSeries.Sequence durationInFrames={150}>
        <ValuePropScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 25 })}
      />

      {/* シーン5: フィナーレ */}
      <TransitionSeries.Sequence durationInFrames={180}>
        <FinaleScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
