/**
 * UltimateMotion - シーン4-6
 * 
 * 中盤〜エンディング：
 * - 引用/ステートメント
 * - コード/テクニカル
 * - エンディング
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
  fadeOut,
  oscillate,
  pulse,
} from "./utils";

const { fontFamily: font } = loadInter();

// ===================
// シーン4: 引用/ステートメント
// ===================
export const Scene4_Statement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // アニメーション
  const lineWidth = lerp(frame, [0, 40], [0, 400], EASE.out);
  const textProgress = spring({
    frame: frame - 15,
    fps,
    config: SPRING.soft,
  });
  
  const floatY = oscillate(frame, 0.02, 4);

  return (
    <AbsoluteFill style={{ background: COLORS.white, overflow: "hidden" }}>
      {/* 背景パターン */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(
              ellipse at 80% 20%,
              ${COLORS.gray[100]} 0%,
              transparent 50%
            )
          `,
        }}
      />
      
      <GridOverlay opacity={0.03} color={COLORS.gray[300]} columns={6} rows={4} />
      
      {/* 大きなクォーテーション */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 60,
          fontFamily: font,
          fontSize: 500,
          fontWeight: 900,
          color: COLORS.gray[950],
          opacity: 0.04,
          lineHeight: 0.6,
          transform: `translateY(${floatY * 0.5}px)`,
        }}
      >
        "
      </div>
      
      {/* メインコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 200,
          maxWidth: 900,
        }}
      >
        {/* アクセントライン */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            background: COLORS.accent.primary,
            borderRadius: 2,
            marginBottom: 40,
          }}
        />
        
        {/* 引用テキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 56,
            fontWeight: TYPOGRAPHY.weight.semibold,
            color: COLORS.gray[900],
            lineHeight: 1.2,
            opacity: textProgress,
            transform: `translateY(${interpolate(textProgress, [0, 1], [40, 0])}px)`,
          }}
        >
          Make videos programmatically.
          <br />
          <span style={{ color: COLORS.gray[400] }}>
            Ship faster. Scale infinitely.
          </span>
        </div>
      </div>
      
      {/* 右サイド: 縦線装飾 */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 3,
          height: "100%",
          background: COLORS.accent.primary,
          opacity: fadeIn(frame, 20, 30) * 0.3,
        }}
      />
      
      {/* 右下: 出典 */}
      <FloatingElement amplitude={3} frequency={0.025}>
        <div
          style={{
            position: "absolute",
            right: 80,
            bottom: 100,
            textAlign: "right",
            opacity: fadeIn(frame, 40, 30),
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: TYPOGRAPHY.size.lg,
              fontWeight: TYPOGRAPHY.weight.semibold,
              color: COLORS.gray[900],
            }}
          >
            REMOTION
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: TYPOGRAPHY.size.xs,
              color: COLORS.gray[500],
              marginTop: 4,
              letterSpacing: TYPOGRAPHY.tracking.wide,
            }}
          >
            remotion.dev
          </div>
        </div>
      </FloatingElement>
      
      {/* 左下: ページ番号 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 50,
          fontFamily: font,
          fontSize: TYPOGRAPHY.size.xs,
          color: COLORS.gray[400],
          letterSpacing: TYPOGRAPHY.tracking.wider,
          opacity: 0.6,
        }}
      >
        04 / 06
      </div>
      
      {/* パーティクル（控えめ） */}
      <ParticleBackground count={15} color={COLORS.gray[300]} speed={0.1} size={2} />
      
      <Vignette intensity={0.15} color={COLORS.gray[200]} />
      <FilmGrain intensity={0.04} />
    </AbsoluteFill>
  );
};

// ===================
// シーン5: コード/テクニカル
// ===================
export const Scene5_Code: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // コード行
  const codeLines = [
    { text: "import { Video } from 'remotion';", color: COLORS.accent.primary },
    { text: "", color: COLORS.white },
    { text: "export const MyVideo = () => {", color: COLORS.accent.secondary },
    { text: "  return <Video src={clip} />;", color: COLORS.white },
    { text: "};", color: COLORS.accent.secondary },
  ];
  
  // タイピングアニメーション
  const totalLength = codeLines.reduce((sum, line) => sum + line.text.length + 1, 0);
  const typedLength = Math.floor(lerp(frame, [10, 80], [0, totalLength]));
  
  let currentLength = 0;
  const displayLines = codeLines.map((line) => {
    const lineStart = currentLength;
    currentLength += line.text.length + 1;
    const visibleChars = Math.max(0, Math.min(line.text.length, typedLength - lineStart));
    return {
      ...line,
      displayText: line.text.slice(0, visibleChars),
    };
  });
  
  // プレビューの表示
  const previewProgress = spring({
    frame: frame - 50,
    fps,
    config: SPRING.default,
  });
  
  const floatY = oscillate(frame, 0.02, 4);

  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* 背景 */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(
              ellipse at 70% 60%,
              ${COLORS.accent.secondary}08 0%,
              transparent 50%
            )
          `,
        }}
      />
      
      <GridOverlay opacity={0.02} columns={8} rows={6} />
      <ParticleBackground count={20} color={COLORS.accent.secondary} speed={0.15} size={2} />
      
      {/* 背景番号 */}
      <div
        style={{
          position: "absolute",
          right: -50,
          top: -100,
          fontFamily: font,
          fontSize: 500,
          fontWeight: 900,
          color: COLORS.white,
          opacity: 0.015,
        }}
      >
        05
      </div>
      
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
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: COLORS.accent.secondary,
            boxShadow: `0 0 10px ${COLORS.accent.secondary}`,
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
          CODE EXAMPLE
        </span>
      </div>
      
      {/* コードエディタ */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 130,
          width: 550,
          background: COLORS.gray[900],
          borderRadius: 12,
          padding: 24,
          border: `1px solid ${COLORS.gray[800]}`,
          transform: `translateY(${floatY}px)`,
        }}
      >
        {/* エディタヘッダー */}
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 20,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#27ca40" }} />
        </div>
        
        {/* コード */}
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 16,
            lineHeight: 1.8,
          }}
        >
          {displayLines.map((line, i) => (
            <div key={`code-${i}-${line.text.slice(0, 5)}`} style={{ display: "flex" }}>
              <span
                style={{
                  color: COLORS.gray[600],
                  width: 30,
                  textAlign: "right",
                  marginRight: 20,
                  fontSize: 14,
                }}
              >
                {i + 1}
              </span>
              <span style={{ color: line.color }}>
                {line.displayText}
              </span>
            </div>
          ))}
          {/* カーソル */}
          <span
            style={{
              opacity: Math.floor(frame / 15) % 2,
              color: COLORS.white,
              marginLeft: 50,
            }}
          >
            |
          </span>
        </div>
      </div>
      
      {/* 出力プレビュー */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 150,
          width: 450,
          height: 253,
          background: COLORS.gray[900],
          borderRadius: 12,
          overflow: "hidden",
          border: `1px solid ${COLORS.gray[800]}`,
          opacity: previewProgress,
          transform: `
            scale(${previewProgress})
            translateY(${floatY * 0.5}px)
          `,
        }}
      >
        {/* プレビューコンテンツ */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background: `linear-gradient(135deg, ${COLORS.accent.primary}20, ${COLORS.accent.secondary}20)`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 28,
              fontWeight: TYPOGRAPHY.weight.bold,
              color: COLORS.white,
              textShadow: `0 0 30px ${COLORS.accent.secondary}60`,
            }}
          >
            OUTPUT PREVIEW
          </div>
        </div>
        
        {/* プレビューラベル */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 16,
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xs,
            color: COLORS.gray[500],
            letterSpacing: TYPOGRAPHY.tracking.wide,
          }}
        >
          PREVIEW
        </div>
      </div>
      
      {/* 矢印（コード→プレビュー） */}
      <div
        style={{
          position: "absolute",
          left: 620,
          top: 280,
          opacity: fadeIn(frame, 60, 20),
          transform: `translateX(${oscillate(frame, 0.05, 5)}px)`,
        }}
      >
        <div
          style={{
            width: 60,
            height: 2,
            background: COLORS.gray[600],
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -8,
            top: -5,
            width: 0,
            height: 0,
            borderTop: "6px solid transparent",
            borderBottom: "6px solid transparent",
            borderLeft: `10px solid ${COLORS.gray[600]}`,
          }}
        />
      </div>
      
      {/* 下部: スペック */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 50,
          display: "flex",
          gap: 60,
          opacity: fadeIn(frame, 40, 30) * 0.7,
        }}
      >
        {[
          { label: "BUNDLE", value: "12KB" },
          { label: "DEPS", value: "React" },
          { label: "LICENSE", value: "MIT" },
        ].map((spec) => (
          <div key={spec.label}>
            <div
              style={{
                fontFamily: font,
                fontSize: TYPOGRAPHY.size.xs,
                color: COLORS.gray[600],
                letterSpacing: TYPOGRAPHY.tracking.wide,
              }}
            >
              {spec.label}
            </div>
            <div
              style={{
                fontFamily: font,
                fontSize: TYPOGRAPHY.size.md,
                color: COLORS.white,
                marginTop: 4,
              }}
            >
              {spec.value}
            </div>
          </div>
        ))}
      </div>
      
      {/* グロー */}
      <Glow color={COLORS.accent.secondary} size={300} x="75%" y="50%" />
      
      <Vignette intensity={0.35} />
      <FilmGrain intensity={0.06} />
    </AbsoluteFill>
  );
};

// ===================
// シーン6: エンディング
// ===================
export const Scene6_Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // アニメーション
  const logoProgress = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  
  const ctaProgress = spring({
    frame: frame - 30,
    fps,
    config: SPRING.default,
  });
  
  const cornersOpacity = fadeIn(frame, 25, 30);
  const globalFadeOut = fadeOut(frame, 75, 20);
  
  const floatY = oscillate(frame, 0.02, 6);
  const pulseScale = pulse(frame, 0.03, 0.98, 1.02);

  return (
    <AbsoluteFill
      style={{
        background: COLORS.gray[950],
        overflow: "hidden",
        opacity: globalFadeOut,
      }}
    >
      {/* 背景グラデーション */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 50%,
              ${COLORS.accent.primary}08 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse at 30% 70%,
              ${COLORS.accent.tertiary}05 0%,
              transparent 40%
            )
          `,
          transform: `scale(${pulseScale})`,
        }}
      />
      
      <ParticleBackground count={50} color={COLORS.white} speed={0.25} size={2} />
      <GridOverlay opacity={0.03} columns={6} rows={4} />
      
      {/* 複数のグロー */}
      <Glow color={COLORS.accent.primary} size={400} x="40%" y="45%" />
      <Glow color={COLORS.accent.tertiary} size={300} x="60%" y="55%" />
      
      {/* 四隅の装飾 */}
      {/* 左上 */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 40,
          opacity: cornersOpacity * 0.4,
        }}
      >
        <div style={{ width: 30, height: 1, background: COLORS.white }} />
        <div style={{ width: 1, height: 30, background: COLORS.white }} />
      </div>
      {/* 右上 */}
      <div
        style={{
          position: "absolute",
          right: 40,
          top: 40,
          opacity: cornersOpacity * 0.4,
        }}
      >
        <div style={{ width: 30, height: 1, background: COLORS.white, marginLeft: "auto" }} />
        <div style={{ width: 1, height: 30, background: COLORS.white, marginLeft: "auto" }} />
      </div>
      {/* 左下 */}
      <div
        style={{
          position: "absolute",
          left: 40,
          bottom: 40,
          opacity: cornersOpacity * 0.4,
        }}
      >
        <div style={{ width: 1, height: 30, background: COLORS.white }} />
        <div style={{ width: 30, height: 1, background: COLORS.white }} />
      </div>
      {/* 右下 */}
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 40,
          opacity: cornersOpacity * 0.4,
        }}
      >
        <div style={{ width: 1, height: 30, background: COLORS.white, marginLeft: "auto" }} />
        <div style={{ width: 30, height: 1, background: COLORS.white, marginLeft: "auto" }} />
      </div>
      
      {/* メインコンテンツ: ロゴエリア */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: "50%",
          transform: `
            translateY(-50%)
            scale(${logoProgress})
            translateY(${floatY}px)
          `,
        }}
      >
        {/* ロゴテキスト */}
        <div
          style={{
            fontFamily: font,
            fontSize: 90,
            fontWeight: TYPOGRAPHY.weight.bold,
            color: COLORS.white,
            letterSpacing: TYPOGRAPHY.tracking.tight,
            textShadow: `0 0 60px ${COLORS.accent.primary}40`,
          }}
        >
          Remotion
        </div>
        
        {/* アンダーライン */}
        <div
          style={{
            width: 80,
            height: 4,
            background: `linear-gradient(90deg, ${COLORS.accent.primary}, ${COLORS.accent.secondary})`,
            borderRadius: 2,
            marginTop: 20,
            transform: `scaleX(${logoProgress})`,
            transformOrigin: "left",
          }}
        />
        
        {/* URL */}
        <div
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.md,
            color: COLORS.gray[500],
            marginTop: 20,
            letterSpacing: TYPOGRAPHY.tracking.wide,
          }}
        >
          remotion.dev
        </div>
      </div>
      
      {/* 右側: CTA */}
      <FloatingElement amplitude={5} frequency={0.02}>
        <div
          style={{
            position: "absolute",
            right: 120,
            top: "50%",
            transform: "translateY(-50%)",
            textAlign: "right",
            opacity: ctaProgress,
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: TYPOGRAPHY.size.lg,
              fontWeight: TYPOGRAPHY.weight.medium,
              color: COLORS.white,
              marginBottom: 12,
            }}
          >
            Start building
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: TYPOGRAPHY.size.sm,
              color: COLORS.accent.secondary,
              padding: "8px 16px",
              background: COLORS.gray[900],
              borderRadius: 6,
              border: `1px solid ${COLORS.gray[800]}`,
            }}
          >
            npm create video
          </div>
        </div>
      </FloatingElement>
      
      {/* 下部中央: クレジット */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 40,
          transform: "translateX(-50%)",
          fontFamily: font,
          fontSize: TYPOGRAPHY.size.xs,
          color: COLORS.gray[600],
          letterSpacing: TYPOGRAPHY.tracking.widest,
          opacity: cornersOpacity * 0.6,
        }}
      >
        MADE WITH REMOTION
      </div>
      
      {/* 光漏れ */}
      <LightLeakEffect color={COLORS.accent.primary} position="left" intensity={0.12} />
      <LightLeakEffect color={COLORS.accent.secondary} position="right" intensity={0.08} />
      
      <Vignette intensity={0.4} />
      <FilmGrain intensity={0.07} />
    </AbsoluteFill>
  );
};
