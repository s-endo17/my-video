/**
 * UltimateMotion - シーン1-3
 * 
 * 全ての改善点を盛り込んだシーン：
 * - 継続的な動き（浮遊、パララックス）
 * - テクスチャ（ノイズ、グレイン）
 * - 3D感/奥行き
 * - レイヤーの重なり
 * - 画面全体の活用
 */

import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import {
  FilmGrain,
  Vignette,
  GridOverlay,
  FloatingElement,
  ParticleBackground,
  Glow,
  LightLeakEffect,
} from "./effects";
import {
  COLORS,
  EASE,
  SPRING,
  TYPOGRAPHY,
  lerp,
  fadeIn,
  staggerDelay,
  oscillate,
  pulse,
} from "./utils";

const { fontFamily: font } = loadInter();

// ===================
// シーン1: ダイナミックオープニング
// ===================
export const Scene1_Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ============ アニメーション値 ============
  
  // メインテキスト
  const mainTextProgress = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  const mainTextY = interpolate(mainTextProgress, [0, 1], [120, 0]);
  const mainTextRotate = interpolate(mainTextProgress, [0, 1], [-5, 0]);
  
  // サブテキスト（遅れて）
  const subTextProgress = spring({
    frame: frame - 25,
    fps,
    config: SPRING.default,
  });
  
  // 装飾要素
  const decorOpacity = fadeIn(frame, 20, 30);
  
  // 継続的な動き
  const floatY = oscillate(frame, 0.03, 8);
  const floatX = oscillate(frame, 0.02, 4, Math.PI / 2);
  const backgroundPulse = pulse(frame, 0.02, 0.8, 1);
  
  // 3Dパララックス
  const parallaxSlow = frame * 0.2;
  const parallaxFast = frame * 0.5;

  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* ============ 背景レイヤー ============ */}
      
      {/* グラデーション背景（動く） */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(
              ellipse at ${30 + oscillate(frame, 0.01, 10)}% ${40 + oscillate(frame, 0.015, 10)}%,
              ${COLORS.accent.tertiary}15 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse at ${70 + oscillate(frame, 0.012, 8)}% ${60 + oscillate(frame, 0.008, 12)}%,
              ${COLORS.accent.primary}10 0%,
              transparent 40%
            )
          `,
          transform: `scale(${backgroundPulse})`,
        }}
      />
      
      {/* パーティクル背景 */}
      <ParticleBackground count={40} color={COLORS.white} speed={0.3} size={2} />
      
      {/* グリッド（微妙に動く） */}
      <div style={{ transform: `translateY(${-parallaxSlow}px)` }}>
        <GridOverlay opacity={0.04} columns={6} rows={4} />
      </div>
      
      {/* グロー */}
      <Glow color={COLORS.accent.primary} size={400} x="20%" y="30%" />
      <Glow color={COLORS.accent.tertiary} size={300} x="80%" y="70%" />
      
      {/* ============ 中景レイヤー ============ */}
      
      {/* 大きな背景番号 */}
      <div
        style={{
          position: "absolute",
          right: -50 + floatX,
          top: -80 + floatY,
          fontFamily: font,
          fontSize: 500,
          fontWeight: 900,
          color: COLORS.white,
          opacity: 0.02,
          transform: `translateY(${-parallaxSlow * 0.5}px)`,
        }}
      >
        01
      </div>
      
      {/* 装飾円（浮遊） */}
      <FloatingElement amplitude={15} frequency={0.02} phase={0}>
        <div
          style={{
            position: "absolute",
            right: 150,
            top: 100,
            width: 200,
            height: 200,
            borderRadius: "50%",
            border: `1px solid ${COLORS.gray[800]}`,
            opacity: decorOpacity * 0.5,
          }}
        />
      </FloatingElement>
      
      <FloatingElement amplitude={10} frequency={0.025} phase={Math.PI}>
        <div
          style={{
            position: "absolute",
            right: 200,
            top: 150,
            width: 100,
            height: 100,
            borderRadius: "50%",
            border: `1px solid ${COLORS.accent.primary}40`,
            opacity: decorOpacity * 0.3,
          }}
        />
      </FloatingElement>
      
      {/* ============ 前景レイヤー ============ */}
      
      {/* 左上: チャプター情報 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 50,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: decorOpacity,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: COLORS.accent.primary,
          }}
        />
        <span
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xs,
            fontWeight: TYPOGRAPHY.weight.medium,
            color: COLORS.gray[500],
            letterSpacing: TYPOGRAPHY.tracking.wider,
          }}
        >
          CHAPTER 01
        </span>
        <div
          style={{
            width: 40,
            height: 1,
            background: COLORS.gray[700],
          }}
        />
        <span
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xs,
            fontWeight: TYPOGRAPHY.weight.medium,
            color: COLORS.gray[600],
            letterSpacing: TYPOGRAPHY.tracking.wide,
          }}
        >
          INTRODUCTION
        </span>
      </div>
      
      {/* メインタイトルエリア */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 180,
        }}
      >
        {/* CREATE - 1行目 */}
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              fontFamily: font,
              fontSize: 140,
              fontWeight: TYPOGRAPHY.weight.extrabold,
              color: COLORS.white,
              lineHeight: 0.85,
              letterSpacing: TYPOGRAPHY.tracking.tighter,
              transform: `
                translateY(${mainTextY}px)
                translateX(${floatX * 0.5}px)
                rotate(${mainTextRotate}deg)
              `,
            }}
          >
            CREATE
          </div>
        </div>
        
        {/* VIDEOS - 2行目（少しずらす） */}
        <div style={{ overflow: "hidden", marginLeft: 40 }}>
          <div
            style={{
              fontFamily: font,
              fontSize: 140,
              fontWeight: TYPOGRAPHY.weight.extrabold,
              color: COLORS.white,
              lineHeight: 0.85,
              letterSpacing: TYPOGRAPHY.tracking.tighter,
              transform: `
                translateY(${mainTextY * 1.2}px)
                translateX(${floatX * 0.3}px)
              `,
            }}
          >
            <span style={{ color: COLORS.accent.primary }}>VI</span>DEOS
          </div>
        </div>
        
        {/* アンダーライン */}
        <div
          style={{
            marginTop: 30,
            marginLeft: 40,
            width: lerp(frame, [30, 60], [0, 250]),
            height: 4,
            background: `linear-gradient(90deg, ${COLORS.accent.primary}, ${COLORS.accent.secondary})`,
            borderRadius: 2,
          }}
        />
        
        {/* サブテキスト */}
        <div
          style={{
            marginTop: 25,
            marginLeft: 40,
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.md,
            fontWeight: TYPOGRAPHY.weight.medium,
            color: COLORS.gray[500],
            letterSpacing: TYPOGRAPHY.tracking.wide,
            opacity: subTextProgress,
            transform: `translateY(${interpolate(subTextProgress, [0, 1], [20, 0])}px)`,
          }}
        >
          Programmatic video generation with React
        </div>
      </div>
      
      {/* 右側: 縦書きテキスト */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 200,
          writingMode: "vertical-rl",
          fontFamily: font,
          fontSize: TYPOGRAPHY.size.xs,
          fontWeight: TYPOGRAPHY.weight.medium,
          color: COLORS.gray[600],
          letterSpacing: TYPOGRAPHY.tracking.widest,
          opacity: decorOpacity,
          transform: `translateY(${floatY * 0.5}px)`,
        }}
      >
        POWERED BY REACT
      </div>
      
      {/* 右側: 統計 */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 220,
          textAlign: "right",
          opacity: lerp(frame, [40, 60], [0, 1]),
        }}
      >
        <FloatingElement amplitude={5} frequency={0.03}>
          <div
            style={{
              fontFamily: font,
              fontSize: 64,
              fontWeight: TYPOGRAPHY.weight.bold,
              color: COLORS.white,
            }}
          >
            60
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: TYPOGRAPHY.size.xs,
              color: COLORS.accent.primary,
              letterSpacing: TYPOGRAPHY.tracking.wider,
              marginTop: 4,
            }}
          >
            FPS
          </div>
        </FloatingElement>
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
            width: 120,
            height: 2,
            background: COLORS.gray[800],
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${(frame / 100) * 100}%`,
              background: COLORS.accent.primary,
              borderRadius: 1,
            }}
          />
        </div>
        <span
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xs,
            color: COLORS.gray[500],
          }}
        >
          {String(Math.min(frame, 100)).padStart(2, "0")}%
        </span>
      </div>
      
      {/* 右下: 座標/フレーム */}
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 50,
          textAlign: "right",
          fontFamily: font,
          fontSize: TYPOGRAPHY.size.xs,
          color: COLORS.gray[600],
          opacity: decorOpacity * 0.7,
        }}
      >
        <div>X: 1280 Y: 720</div>
        <div style={{ marginTop: 4 }}>
          FRAME: {String(frame).padStart(4, "0")}
        </div>
      </div>
      
      {/* ============ オーバーレイ ============ */}
      <LightLeakEffect color={COLORS.accent.primary} position="right" intensity={0.15} />
      <Vignette intensity={0.4} />
      <FilmGrain intensity={0.08} />
    </AbsoluteFill>
  );
};

// ===================
// シーン2: データ/統計
// ===================
export const Scene2_Data: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // 統計データ
  const stats = [
    { value: "60", label: "FPS", unit: "", color: COLORS.accent.primary },
    { value: "4K", label: "RESOLUTION", unit: "", color: COLORS.accent.secondary },
    { value: "100", label: "SCALABLE", unit: "%", color: COLORS.accent.cyan },
  ];
  
  // 継続的な動き
  const floatY = oscillate(frame, 0.025, 6);
  const backgroundShift = frame * 0.1;

  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* 背景グラデーション（動く） */}
      <AbsoluteFill
        style={{
          background: `
            linear-gradient(
              ${135 + oscillate(frame, 0.005, 10)}deg,
              ${COLORS.gray[950]} 0%,
              ${COLORS.gray[900]} 50%,
              ${COLORS.gray[950]} 100%
            )
          `,
        }}
      />
      
      {/* パーティクル */}
      <ParticleBackground count={30} color={COLORS.accent.cyan} speed={0.2} size={2} />
      
      {/* グリッド */}
      <GridOverlay opacity={0.03} columns={8} rows={6} />
      
      {/* 背景の大きな数字 */}
      <div
        style={{
          position: "absolute",
          right: -100,
          bottom: -150,
          fontFamily: font,
          fontSize: 600,
          fontWeight: 900,
          color: COLORS.white,
          opacity: 0.015,
          transform: `translateY(${-backgroundShift}px)`,
        }}
      >
        02
      </div>
      
      {/* グロー */}
      <Glow color={COLORS.accent.cyan} size={350} x="50%" y="50%" />
      
      {/* 左上ラベル */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 50,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: fadeIn(frame, 0, 20),
        }}
      >
        <div
          style={{
            width: 30,
            height: 1,
            background: COLORS.accent.secondary,
          }}
        />
        <span
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xs,
            fontWeight: TYPOGRAPHY.weight.medium,
            color: COLORS.accent.secondary,
            letterSpacing: TYPOGRAPHY.tracking.wider,
          }}
        >
          PERFORMANCE
        </span>
      </div>
      
      {/* メインコンテンツ: 統計カード */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          justifyContent: "center",
          gap: 80,
          padding: "0 100px",
        }}
      >
        {stats.map((stat, i) => {
          const delay = staggerDelay(i, 10, 12);
          const progress = spring({
            frame: frame - delay,
            fps,
            config: SPRING.bouncy,
          });
          
          // カウントアップ
          const numValue = parseInt(stat.value) || 0;
          const countValue = Math.round(
            lerp(frame, [delay + 10, delay + 50], [0, numValue])
          );
          const displayValue = isNaN(numValue) ? stat.value : countValue;
          
          return (
            <FloatingElement
              key={stat.label}
              amplitude={8}
              frequency={0.02}
              phase={i * 1.5}
            >
              <div
                style={{
                  textAlign: "center",
                  transform: `scale(${progress}) translateY(${floatY}px)`,
                  opacity: progress,
                }}
              >
                {/* 値 */}
                <div
                  style={{
                    fontFamily: font,
                    fontSize: 120,
                    fontWeight: TYPOGRAPHY.weight.extrabold,
                    color: COLORS.white,
                    lineHeight: 0.9,
                    textShadow: `0 0 60px ${stat.color}40`,
                  }}
                >
                  {displayValue}
                  <span style={{ fontSize: 60, color: stat.color }}>
                    {stat.unit}
                  </span>
                </div>
                
                {/* ライン */}
                <div
                  style={{
                    width: 50,
                    height: 3,
                    background: stat.color,
                    margin: "20px auto",
                    borderRadius: 2,
                    transform: `scaleX(${progress})`,
                  }}
                />
                
                {/* ラベル */}
                <div
                  style={{
                    fontFamily: font,
                    fontSize: TYPOGRAPHY.size.sm,
                    fontWeight: TYPOGRAPHY.weight.medium,
                    color: COLORS.gray[500],
                    letterSpacing: TYPOGRAPHY.tracking.wider,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            </FloatingElement>
          );
        })}
      </div>
      
      {/* 接続線（SVG） */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <line
          x1="380"
          y1="360"
          x2="500"
          y2="360"
          stroke={COLORS.gray[800]}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity={fadeIn(frame, 40, 20)}
        />
        <line
          x1="780"
          y1="360"
          x2="900"
          y2="360"
          stroke={COLORS.gray[800]}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity={fadeIn(frame, 50, 20)}
        />
      </svg>
      
      {/* 右下: コード風テキスト */}
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 80,
          fontFamily: "monospace",
          fontSize: TYPOGRAPHY.size.xs,
          color: COLORS.gray[600],
          opacity: fadeIn(frame, 30, 30) * 0.7,
          textAlign: "right",
        }}
      >
        <div style={{ color: COLORS.accent.secondary }}>
          {"// optimized rendering"}
        </div>
        <div style={{ marginTop: 4 }}>
          {"render({ quality: 'max' });"}
        </div>
      </div>
      
      {/* オーバーレイ */}
      <Vignette intensity={0.35} />
      <FilmGrain intensity={0.06} />
    </AbsoluteFill>
  );
};

// ===================
// シーン3: 機能紹介
// ===================
export const Scene3_Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // 機能リスト（非対称配置）
  const features = [
    { title: "REACT", sub: "Component-based", x: 80, y: 120, size: 72, delay: 0 },
    { title: "TYPESCRIPT", sub: "Type-safe", x: 450, y: 280, size: 56, delay: 8 },
    { title: "SSR", sub: "Server rendering", x: 800, y: 160, size: 48, delay: 16 },
    { title: "API", sub: "Programmatic", x: 150, y: 450, size: 44, delay: 24 },
    { title: "CLI", sub: "Command line", x: 650, y: 500, size: 40, delay: 32 },
  ];
  
  const floatY = oscillate(frame, 0.02, 5);

  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* 背景 */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(
              ellipse at 30% 30%,
              ${COLORS.accent.tertiary}08 0%,
              transparent 50%
            )
          `,
        }}
      />
      
      <ParticleBackground count={25} color={COLORS.accent.tertiary} speed={0.15} size={2} />
      <GridOverlay opacity={0.025} columns={5} rows={4} />
      
      {/* 背景番号 */}
      <div
        style={{
          position: "absolute",
          left: -80,
          top: -50,
          fontFamily: font,
          fontSize: 450,
          fontWeight: 900,
          color: COLORS.white,
          opacity: 0.015,
        }}
      >
        03
      </div>
      
      {/* 左上ラベル */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 50,
          opacity: fadeIn(frame, 0, 20),
        }}
      >
        <span
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xs,
            fontWeight: TYPOGRAPHY.weight.semibold,
            color: COLORS.accent.tertiary,
            letterSpacing: TYPOGRAPHY.tracking.widest,
          }}
        >
          FEATURES
        </span>
      </div>
      
      {/* 機能要素 */}
      {features.map((f, i) => {
        const progress = spring({
          frame: frame - f.delay,
          fps,
          config: SPRING.bouncy,
        });
        
        const itemFloat = oscillate(frame, 0.015, 6, i * 0.8);
        
        return (
          <div
            key={f.title}
            style={{
              position: "absolute",
              left: f.x,
              top: f.y,
              transform: `
                scale(${progress})
                translateY(${itemFloat}px)
              `,
              transformOrigin: "left top",
              opacity: progress,
            }}
          >
            {/* メインテキスト */}
            <div
              style={{
                fontFamily: font,
                fontSize: f.size,
                fontWeight: TYPOGRAPHY.weight.bold,
                color: COLORS.white,
                lineHeight: 0.9,
              }}
            >
              {f.title}
            </div>
            
            {/* サブテキスト */}
            <div
              style={{
                fontFamily: font,
                fontSize: TYPOGRAPHY.size.xs,
                color: COLORS.gray[500],
                marginTop: 8,
                letterSpacing: TYPOGRAPHY.tracking.wide,
              }}
            >
              {f.sub}
            </div>
            
            {/* ドット装飾 */}
            <div
              style={{
                position: "absolute",
                left: -20,
                top: f.size / 2 - 4,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: COLORS.accent.tertiary,
                opacity: 0.6,
              }}
            />
          </div>
        );
      })}
      
      {/* 接続線（機能間） */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        {/* React → TypeScript */}
        <path
          d={`M 200 170 Q 350 200 430 280`}
          fill="none"
          stroke={COLORS.gray[800]}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity={fadeIn(frame, 20, 20) * 0.5}
        />
        {/* TypeScript → SSR */}
        <path
          d={`M 580 300 Q 700 220 780 180`}
          fill="none"
          stroke={COLORS.gray[800]}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity={fadeIn(frame, 35, 20) * 0.5}
        />
      </svg>
      
      {/* 右下: 装飾 */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 80,
          opacity: fadeIn(frame, 40, 30) * 0.3,
        }}
      >
        {/* 十字 */}
        <div
          style={{
            position: "relative",
            width: 40,
            height: 40,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              width: 1,
              height: "100%",
              background: COLORS.white,
              transform: "translateX(-50%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              width: "100%",
              height: 1,
              background: COLORS.white,
              transform: "translateY(-50%)",
            }}
          />
        </div>
      </div>
      
      {/* グロー */}
      <Glow color={COLORS.accent.tertiary} size={250} x="40%" y="40%" />
      
      {/* オーバーレイ */}
      <LightLeakEffect color={COLORS.accent.tertiary} position="left" intensity={0.1} />
      <Vignette intensity={0.35} />
      <FilmGrain intensity={0.06} />
    </AbsoluteFill>
  );
};
