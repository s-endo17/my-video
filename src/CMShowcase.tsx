/**
 * CM風エフェクトモリモリショーケース
 * 
 * すべてのクールなエフェクトを詰め込んだ超派手なデモ
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadNotoSansJP } from "@remotion/google-fonts/NotoSansJP";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  random,
} from "remotion";
import { useMemo } from "react";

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
  orange: "#f97316",
  yellow: "#eab308",
  dark: "#0f172a",
  darker: "#020617",
  light: "#f8fafc",
  muted: "#94a3b8",
};

// ===================
// エフェクトコンポーネント
// ===================

// 1. ズームパルス（ビート同期）
const ZoomPulse: React.FC<{ 
  children: React.ReactNode;
  beatInterval?: number;
  intensity?: number;
}> = ({ children, beatInterval = 10, intensity = 0.03 }) => {
  const frame = useCurrentFrame();
  
  const beatFrame = frame % beatInterval;
  const pulse = interpolate(beatFrame, [0, 3, beatInterval], [1, 1 + intensity, 1], {
    extrapolateRight: 'clamp',
  });
  
  return (
    <AbsoluteFill style={{ transform: `scale(${pulse})` }}>
      {children}
    </AbsoluteFill>
  );
};

// 2. カメラシェイク
const CameraShake: React.FC<{ 
  children: React.ReactNode;
  intensity?: number;
  speed?: number;
}> = ({ children, intensity = 1, speed = 1 }) => {
  const frame = useCurrentFrame();
  
  const shakeX = Math.sin(frame * 1.5 * speed) * 4 * intensity;
  const shakeY = Math.cos(frame * 2.1 * speed) * 3 * intensity;
  const rotation = Math.sin(frame * 0.8 * speed) * 0.3 * intensity;
  
  return (
    <AbsoluteFill style={{
      transform: `translate(${shakeX}px, ${shakeY}px) rotate(${rotation}deg)`,
    }}>
      {children}
    </AbsoluteFill>
  );
};

// 3. グリッチエフェクト
const Glitch: React.FC<{ 
  children: React.ReactNode;
  probability?: number;
}> = ({ children, probability = 0.1 }) => {
  const frame = useCurrentFrame();
  
  // 確定的なランダム（フレームごとに同じ値）
  const glitchRandom = random(`glitch-${frame}`);
  const glitchActive = glitchRandom < probability;
  const offsetX = glitchActive ? (random(`glitch-x-${frame}`) - 0.5) * 20 : 0;
  const offsetY = glitchActive ? (random(`glitch-y-${frame}`) - 0.5) * 10 : 0;
  const skew = glitchActive ? (random(`glitch-skew-${frame}`) - 0.5) * 5 : 0;
  
  return (
    <AbsoluteFill>
      {/* 赤チャンネル */}
      <AbsoluteFill style={{
        transform: `translate(${offsetX * 1.5}px, ${offsetY}px) skewX(${skew}deg)`,
        opacity: glitchActive ? 0.8 : 0,
        background: 'transparent',
        mixBlendMode: 'screen',
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          background: `rgba(255, 0, 0, 0.3)`,
        }} />
      </AbsoluteFill>
      
      {/* シアンチャンネル */}
      <AbsoluteFill style={{
        transform: `translate(${-offsetX * 1.5}px, ${-offsetY}px) skewX(${-skew}deg)`,
        opacity: glitchActive ? 0.8 : 0,
        background: 'transparent',
        mixBlendMode: 'screen',
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          background: `rgba(0, 255, 255, 0.3)`,
        }} />
      </AbsoluteFill>
      
      {/* メインコンテンツ */}
      <AbsoluteFill style={{
        transform: `translate(${offsetX}px, ${offsetY}px) skewX(${skew * 0.5}deg)`,
      }}>
        {children}
      </AbsoluteFill>
      
      {/* スキャンライン */}
      {glitchActive && (
        <AbsoluteFill style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.3) 2px,
            rgba(0, 0, 0, 0.3) 4px
          )`,
          pointerEvents: 'none',
        }} />
      )}
    </AbsoluteFill>
  );
};

// 4. 色収差（Chromatic Aberration）
const ChromaticAberration: React.FC<{ 
  children: React.ReactNode;
  amount?: number;
}> = ({ children, amount = 4 }) => {
  const frame = useCurrentFrame();
  
  const dynamicAmount = amount * (1 + Math.sin(frame * 0.08) * 0.5);
  
  return (
    <AbsoluteFill>
      {children}
      {/* 色収差オーバーレイ */}
      <AbsoluteFill style={{
        background: `linear-gradient(
          90deg,
          rgba(255, 0, 0, 0.03) 0%,
          transparent 30%,
          transparent 70%,
          rgba(0, 255, 255, 0.03) 100%
        )`,
        transform: `scaleX(${1 + dynamicAmount * 0.01})`,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }} />
    </AbsoluteFill>
  );
};

// 5. フラッシュ/ストロボ
const Flash: React.FC<{ 
  triggerFrame: number;
  duration?: number;
  color?: string;
}> = ({ triggerFrame, duration = 15, color = '#ffffff' }) => {
  const frame = useCurrentFrame();
  
  const localFrame = frame - triggerFrame;
  if (localFrame < 0 || localFrame > duration) return null;
  
  const opacity = interpolate(localFrame, [0, 2, duration], [1, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  
  return (
    <AbsoluteFill style={{
      background: color,
      opacity,
      mixBlendMode: 'screen',
      pointerEvents: 'none',
    }} />
  );
};

// 6. スピードライン
const SpeedLines: React.FC<{ 
  opacity?: number;
  color?: string;
}> = ({ opacity = 0.3, color = '#ffffff' }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  const lines = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    angle: (i / 40) * Math.PI * 2,
    baseLength: 150 + (i % 5) * 50,
    speed: 10 + (i % 3) * 5,
    thickness: 1 + (i % 3),
  })), []);
  
  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {lines.map((line) => {
        const length = line.baseLength + (frame * line.speed) % 200;
        const lineOpacity = opacity * (0.5 + Math.sin(frame * 0.1 + line.id) * 0.5);
        
        return (
          <div
            key={line.id}
            style={{
              position: 'absolute',
              left: width / 2,
              top: height / 2,
              width: length,
              height: line.thickness,
              background: `linear-gradient(90deg, transparent, ${color})`,
              transform: `rotate(${line.angle}rad)`,
              transformOrigin: '0 50%',
              opacity: lineOpacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// 7. パーティクル爆発
const ParticleExplosion: React.FC<{
  triggerFrame: number;
  duration?: number;
  particleCount?: number;
  colors?: string[];
}> = ({ 
  triggerFrame, 
  duration = 45, 
  particleCount = 50,
  colors = [COLORS.primary, COLORS.secondary, COLORS.accent, COLORS.yellow]
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  // useMemoは条件分岐の前に呼ぶ（Hooksのルール）
  const particles = useMemo(() => Array.from({ length: particleCount }).map((_, i) => ({
    id: i,
    angle: random(`particle-angle-${i}`) * Math.PI * 2,
    speed: 5 + random(`particle-speed-${i}`) * 15,
    size: 4 + random(`particle-size-${i}`) * 12,
    color: colors[Math.floor(random(`particle-color-${i}`) * colors.length)],
    rotationSpeed: (random(`particle-rot-${i}`) - 0.5) * 20,
  })), [particleCount, colors]);
  
  const localFrame = frame - triggerFrame;
  if (localFrame < 0 || localFrame > duration) return null;
  
  const progress = localFrame / duration;
  const globalOpacity = interpolate(progress, [0, 0.2, 1], [1, 1, 0]);
  
  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map((p) => {
        const distance = p.speed * localFrame;
        const x = width / 2 + Math.cos(p.angle) * distance;
        const y = height / 2 + Math.sin(p.angle) * distance + localFrame * 0.5; // 重力
        const rotation = localFrame * p.rotationSpeed;
        const scale = interpolate(progress, [0, 0.1, 1], [0, 1, 0.3]);
        
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              background: p.color,
              borderRadius: p.id % 3 === 0 ? '50%' : '2px',
              transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
              opacity: globalOpacity,
              boxShadow: `0 0 10px ${p.color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// 8. ビネット（画面端を暗く）
const Vignette: React.FC<{ intensity?: number }> = ({ intensity = 0.6 }) => {
  return (
    <AbsoluteFill style={{
      background: `radial-gradient(
        ellipse at center,
        transparent 40%,
        rgba(0, 0, 0, ${intensity}) 100%
      )`,
      pointerEvents: 'none',
    }} />
  );
};

// 9. ダイナミックズーム
const DynamicZoom: React.FC<{ 
  children: React.ReactNode;
  startScale?: number;
  endScale?: number;
}> = ({ children, startScale = 1.15, endScale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const zoom = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 60 },
  });
  
  const scale = interpolate(zoom, [0, 1], [startScale, endScale]);
  
  return (
    <AbsoluteFill style={{
      transform: `scale(${scale})`,
      transformOrigin: 'center center',
    }}>
      {children}
    </AbsoluteFill>
  );
};

// 10. テキストグリッチ
const GlitchText: React.FC<{
  text: string;
  style?: React.CSSProperties;
}> = ({ text, style }) => {
  const frame = useCurrentFrame();
  
  const glitchChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?";
  const isGlitching = random(`text-glitch-${frame}`) < 0.1;
  
  const displayText = isGlitching 
    ? text.split('').map((char, i) => 
        random(`char-${frame}-${i}`) < 0.3 
          ? glitchChars[Math.floor(random(`char-replace-${frame}-${i}`) * glitchChars.length)]
          : char
      ).join('')
    : text;
  
  return (
    <span style={{
      ...style,
      textShadow: isGlitching 
        ? `2px 0 ${COLORS.secondary}, -2px 0 ${COLORS.accent}` 
        : style?.textShadow,
    }}>
      {displayText}
    </span>
  );
};

// ===================
// シーンコンポーネント
// ===================

// イントロシーン - 超派手なオープニング
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const titleScale = spring({ frame, fps, delay: 20, config: { damping: 8, stiffness: 100 } });
  const titleY = interpolate(titleScale, [0, 1], [100, 0]);
  
  // 背景の動くグラデーション
  const gradientAngle = frame * 2;
  
  return (
    <DynamicZoom startScale={1.3} endScale={1}>
      <CameraShake intensity={frame < 30 ? 2 : 0.5} speed={1.5}>
        <AbsoluteFill style={{
          background: `
            linear-gradient(${gradientAngle}deg, 
              ${COLORS.darker} 0%, 
              ${COLORS.dark} 30%,
              #1e1b4b 60%,
              ${COLORS.darker} 100%
            )
          `,
        }}>
          {/* 動く背景パターン */}
          <AbsoluteFill style={{
            backgroundImage: `
              radial-gradient(circle at 20% 80%, ${COLORS.primary}20 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, ${COLORS.secondary}20 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, ${COLORS.accent}10 0%, transparent 30%)
            `,
            transform: `scale(${1 + Math.sin(frame * 0.02) * 0.1})`,
          }} />
          
          {/* メインタイトル */}
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              transform: `scale(${titleScale}) translateY(${titleY}px)`,
              textAlign: 'center',
            }}>
              <GlitchText
                text="REMOTION"
                style={{
                  fontFamily: poppinsFont,
                  fontSize: 140,
                  fontWeight: 900,
                  color: COLORS.light,
                  textShadow: `
                    0 0 60px ${COLORS.primary},
                    0 0 120px ${COLORS.primary}80,
                    0 0 180px ${COLORS.secondary}40
                  `,
                  letterSpacing: -4,
                }}
              />
              <div style={{
                fontFamily: interFont,
                fontSize: 28,
                color: COLORS.accent,
                letterSpacing: 20,
                marginTop: 20,
                opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              }}>
                MAXIMUM EFFECTS
              </div>
            </div>
          </AbsoluteFill>
          
          <SpeedLines opacity={0.15} />
          <Vignette intensity={0.7} />
        </AbsoluteFill>
      </CameraShake>
    </DynamicZoom>
  );
};

// フィーチャーシーン - 機能紹介（派手版）
const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const features = [
    { icon: "⚡", label: "SPEED", color: COLORS.yellow },
    { icon: "🔥", label: "POWER", color: COLORS.orange },
    { icon: "✨", label: "STYLE", color: COLORS.secondary },
    { icon: "🚀", label: "FUTURE", color: COLORS.accent },
  ];
  
  return (
    <ZoomPulse beatInterval={8} intensity={0.04}>
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse at center, #1a1a2e 0%, ${COLORS.darker} 100%)`,
      }}>
        {/* 回転する背景リング */}
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          {[1, 2, 3].map((ring) => (
            <div
              key={ring}
              style={{
                position: 'absolute',
                width: 400 + ring * 150,
                height: 400 + ring * 150,
                border: `2px solid ${COLORS.primary}20`,
                borderRadius: '50%',
                transform: `rotate(${frame * (ring % 2 === 0 ? 1 : -1)}deg)`,
              }}
            />
          ))}
        </AbsoluteFill>
        
        {/* フィーチャーカード */}
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 40 }}>
            {features.map((f, i) => {
              const delay = i * 10;
              const scale = spring({ frame, fps, delay, config: { damping: 10, stiffness: 150 } });
              const float = Math.sin(frame * 0.06 + i * 1.5) * 12;
              const glow = 0.5 + Math.sin(frame * 0.1 + i) * 0.5;
              
              return (
                <div
                  key={f.label}
                  style={{
                    textAlign: 'center',
                    transform: `scale(${scale}) translateY(${float}px)`,
                  }}
                >
                  <div style={{
                    width: 120,
                    height: 120,
                    borderRadius: 20,
                    background: `linear-gradient(135deg, ${f.color}40, ${f.color}10)`,
                    border: `3px solid ${f.color}`,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: 50,
                    boxShadow: `
                      0 0 ${30 * glow}px ${f.color}60,
                      0 20px 40px rgba(0,0,0,0.5)
                    `,
                  }}>
                    {f.icon}
                  </div>
                  <div style={{
                    fontFamily: poppinsFont,
                    fontSize: 18,
                    fontWeight: 700,
                    color: f.color,
                    marginTop: 16,
                    letterSpacing: 3,
                  }}>
                    {f.label}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
        
        <Vignette intensity={0.5} />
      </AbsoluteFill>
    </ZoomPulse>
  );
};

// アクションシーン - 超インパクト
const ActionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const impactFrame = 20;
  const postImpact = frame > impactFrame;
  
  // インパクト時のズーム
  const impactZoom = postImpact
    ? spring({ frame: frame - impactFrame, fps, config: { damping: 8 } })
    : 0;
  const scale = interpolate(impactZoom, [0, 1], [1.5, 1]);
  
  // テキストの登場
  const textScale = spring({ frame: frame - impactFrame - 5, fps, config: { damping: 10, stiffness: 200 } });
  
  return (
    <Glitch probability={postImpact ? 0.15 : 0}>
      <CameraShake intensity={postImpact ? 3 - impactZoom * 2.5 : 0} speed={2}>
        <AbsoluteFill style={{
          background: COLORS.darker,
          transform: `scale(${scale})`,
        }}>
          {/* 衝撃波リング */}
          {postImpact && (
            <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
              {[0, 5, 10].map((delay) => {
                const ringProgress = spring({ frame: frame - impactFrame - delay, fps, config: { damping: 20 } });
                const ringSize = interpolate(ringProgress, [0, 1], [0, 800]);
                const ringOpacity = interpolate(ringProgress, [0, 0.3, 1], [0.8, 0.5, 0]);
                
                return (
                  <div
                    key={delay}
                    style={{
                      position: 'absolute',
                      width: ringSize,
                      height: ringSize,
                      border: `4px solid ${COLORS.accent}`,
                      borderRadius: '50%',
                      opacity: ringOpacity,
                      boxShadow: `0 0 30px ${COLORS.accent}`,
                    }}
                  />
                );
              })}
            </AbsoluteFill>
          )}
          
          {/* IMPACT テキスト */}
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              transform: `scale(${Math.max(0, textScale)})`,
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: poppinsFont,
                fontSize: 160,
                fontWeight: 900,
                color: COLORS.light,
                textShadow: `
                  0 0 40px ${COLORS.secondary},
                  0 0 80px ${COLORS.secondary}80
                `,
                letterSpacing: -8,
              }}>
                IMPACT
              </div>
            </div>
          </AbsoluteFill>
          
          <SpeedLines opacity={postImpact ? 0.4 : 0} color={COLORS.secondary} />
          <Vignette intensity={0.8} />
        </AbsoluteFill>
      </CameraShake>
    </Glitch>
  );
};

// データシーン - アニメーション棒グラフ
const DataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const bars = [
    { label: "EFFECTS", value: 100, color: COLORS.primary },
    { label: "ENERGY", value: 95, color: COLORS.secondary },
    { label: "MOTION", value: 90, color: COLORS.accent },
    { label: "STYLE", value: 85, color: COLORS.purple },
    { label: "POWER", value: 80, color: COLORS.emerald },
  ];
  
  return (
    <ZoomPulse beatInterval={12} intensity={0.02}>
      <ChromaticAberration amount={2}>
        <AbsoluteFill style={{
          background: `linear-gradient(180deg, ${COLORS.darker} 0%, #0a0a1a 100%)`,
          padding: 80,
        }}>
          <h2 style={{
            fontFamily: poppinsFont,
            fontSize: 48,
            fontWeight: 800,
            color: COLORS.light,
            marginBottom: 50,
            textAlign: 'center',
            textShadow: `0 0 30px ${COLORS.primary}`,
          }}>
            FULL POWER
          </h2>
          
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            {bars.map((bar, i) => {
              const delay = 15 + i * 6;
              const progress = spring({ frame, fps, delay, config: { damping: 15, stiffness: 100 } });
              const width = bar.value * progress;
              const glow = 0.5 + Math.sin(frame * 0.1 + i) * 0.5;
              
              return (
                <div key={bar.label} style={{ marginBottom: 28 }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    fontFamily: poppinsFont,
                    fontSize: 18,
                    fontWeight: 700,
                  }}>
                    <span style={{ color: bar.color }}>{bar.label}</span>
                    <span style={{ color: COLORS.light }}>{Math.round(width)}%</span>
                  </div>
                  <div style={{
                    height: 20,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${width}%`,
                      background: `linear-gradient(90deg, ${bar.color}, ${bar.color}dd)`,
                      borderRadius: 10,
                      boxShadow: `0 0 ${20 * glow}px ${bar.color}80`,
                      transition: 'box-shadow 0.1s',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
          
          <Vignette intensity={0.5} />
        </AbsoluteFill>
      </ChromaticAberration>
    </ZoomPulse>
  );
};

// フィナーレシーン - グランドフィナーレ
const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const titleScale = spring({ frame, fps, delay: 10, config: { damping: 8, stiffness: 120 } });
  const glowPulse = 0.5 + Math.sin(frame * 0.15) * 0.5;
  
  // 背景のパーティクル
  const bgParticles = useMemo(() => Array.from({ length: 100 }).map((_, i) => ({
    id: `finale-particle-${i}`,
    x: random(`finale-x-${i}`) * 100,
    y: random(`finale-y-${i}`) * 100,
    size: 2 + random(`finale-size-${i}`) * 4,
    speed: 0.2 + random(`finale-speed-${i}`) * 0.5,
    color: [COLORS.primary, COLORS.secondary, COLORS.accent][Math.floor(random(`finale-color-${i}`) * 3)],
    offset: i, // アニメーションオフセット用
  })), []);
  
  return (
    <ZoomPulse beatInterval={6} intensity={0.05}>
      <Glitch probability={0.05}>
        <AbsoluteFill style={{ background: COLORS.darker }}>
          {/* 動くパーティクル背景 */}
          {bgParticles.map((p) => {
            const y = (p.y + frame * p.speed) % 100;
            return (
              <div
                key={p.id}
                style={{
                  position: 'absolute',
                  left: `${p.x}%`,
                  top: `${y}%`,
                  width: p.size,
                  height: p.size,
                  borderRadius: '50%',
                  background: p.color,
                  opacity: 0.4 + Math.sin(frame * 0.05 + p.offset) * 0.3,
                  filter: 'blur(1px)',
                }}
              />
            );
          })}
          
          {/* グラデーション背景グロー */}
          <AbsoluteFill style={{
            background: `
              radial-gradient(circle at 30% 30%, ${COLORS.primary}30 0%, transparent 40%),
              radial-gradient(circle at 70% 70%, ${COLORS.secondary}30 0%, transparent 40%),
              radial-gradient(circle at 50% 50%, ${COLORS.accent}20 0%, transparent 50%)
            `,
            transform: `scale(${1.2 + glowPulse * 0.2})`,
          }} />
          
          {/* メインタイトル */}
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              transform: `scale(${titleScale})`,
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: poppinsFont,
                fontSize: 120,
                fontWeight: 900,
                background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary}, ${COLORS.accent}, ${COLORS.yellow})`,
                backgroundSize: '300% 300%',
                backgroundPosition: `${frame * 2}% ${frame * 2}%`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: `drop-shadow(0 0 ${30 + glowPulse * 30}px ${COLORS.primary})`,
                letterSpacing: -2,
              }}>
                REMOTION
              </div>
              <div style={{
                fontFamily: interFont,
                fontSize: 24,
                color: COLORS.light,
                marginTop: 30,
                letterSpacing: 8,
                opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              }}>
                EVERYTHING IS PROGRAMMABLE
              </div>
              <div style={{
                fontFamily: notoSansFont,
                fontSize: 18,
                color: COLORS.muted,
                marginTop: 15,
                opacity: interpolate(frame, [45, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              }}>
                コードで創る、無限の表現
              </div>
            </div>
          </AbsoluteFill>
          
          <SpeedLines opacity={0.1} />
          <Vignette intensity={0.6} />
        </AbsoluteFill>
      </Glitch>
    </ZoomPulse>
  );
};

// ===================
// メインコンポジション
// ===================
export const CMShowcase: React.FC = () => {
  // シーンタイミング
  const scene1End = 90;      // イントロ: 3秒
  const scene2End = 180;     // フィーチャー: 3秒
  const scene3End = 270;     // アクション: 3秒
  const scene4End = 390;     // データ: 4秒
  const totalFrames = 510;   // フィナーレ: 4秒 → 合計17秒
  
  return (
    <ChromaticAberration amount={1.5}>
      {/* シーン1: イントロ */}
      <Sequence from={0} durationInFrames={scene1End}>
        <IntroScene />
      </Sequence>
      
      {/* フラッシュトランジション 1→2 */}
      <Flash triggerFrame={scene1End - 5} color={COLORS.primary} duration={20} />
      <ParticleExplosion triggerFrame={scene1End - 3} duration={40} />
      
      {/* シーン2: フィーチャー */}
      <Sequence from={scene1End} durationInFrames={scene2End - scene1End}>
        <FeaturesScene />
      </Sequence>
      
      {/* フラッシュトランジション 2→3 */}
      <Flash triggerFrame={scene2End - 5} color={COLORS.secondary} duration={25} />
      
      {/* シーン3: アクション */}
      <Sequence from={scene2End} durationInFrames={scene3End - scene2End}>
        <ActionScene />
      </Sequence>
      
      {/* パーティクル爆発 */}
      <ParticleExplosion triggerFrame={scene2End + 20} duration={50} particleCount={80} />
      
      {/* フラッシュトランジション 3→4 */}
      <Flash triggerFrame={scene3End - 5} color={COLORS.accent} duration={20} />
      
      {/* シーン4: データ */}
      <Sequence from={scene3End} durationInFrames={scene4End - scene3End}>
        <DataScene />
      </Sequence>
      
      {/* フラッシュトランジション 4→5 */}
      <Flash triggerFrame={scene4End - 5} color="#ffffff" duration={30} />
      <ParticleExplosion 
        triggerFrame={scene4End - 3} 
        duration={60} 
        particleCount={100}
        colors={[COLORS.primary, COLORS.secondary, COLORS.accent, COLORS.yellow, COLORS.emerald]}
      />
      
      {/* シーン5: フィナーレ */}
      <Sequence from={scene4End} durationInFrames={totalFrames - scene4End}>
        <FinaleScene />
      </Sequence>
    </ChromaticAberration>
  );
};
