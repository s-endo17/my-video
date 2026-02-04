/**
 * UltimateMotion - 画像を使ったシーン集
 * 
 * 画像素材を活用したモーショングラフィックス：
 * - フルスクリーン画像 + テキストオーバーレイ
 * - ケン・バーンズ効果（ズーム/パン）
 * - 画像マスクリビール
 * - 画像パララックス
 * - 画像グリッド
 * - デュオトーン/カラーグレーディング
 */

import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import {
  FilmGrain,
  Vignette,
} from "./effects";
import {
  COLORS,
  EASE,
  SPRING,
  TYPOGRAPHY,
  lerp,
  fadeIn,
  oscillate,
} from "./utils";

const { fontFamily: font } = loadInter();

// ===================
// Unsplash画像URL
// ===================
const IMAGES = {
  // テクノロジー/コード
  tech1: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1280&h=720&fit=crop",
  tech2: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1280&h=720&fit=crop",
  tech3: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1280&h=720&fit=crop",
  
  // 抽象/グラデーション
  abstract1: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1280&h=720&fit=crop",
  abstract2: "https://images.unsplash.com/photo-1557683316-973673bdar25?w=1280&h=720&fit=crop",
  abstract3: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1280&h=720&fit=crop",
  
  // ミニマル/建築
  minimal1: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1280&h=720&fit=crop",
  minimal2: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1280&h=720&fit=crop",
  minimal3: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1280&h=720&fit=crop",
  
  // 自然/テクスチャ
  nature1: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1280&h=720&fit=crop",
  nature2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1280&h=720&fit=crop",
  
  // 人物/ポートレート
  people1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1280&h=720&fit=crop",
};

// ===================
// シーン: フルスクリーン画像 + テキストオーバーレイ
// ===================
export const ImageScene_FullScreen: React.FC<{
  imageUrl?: string;
  title?: string;
  subtitle?: string;
}> = ({
  imageUrl = IMAGES.tech1,
  title = "CREATE",
  subtitle = "with code",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // ケン・バーンズ効果（ゆっくりズーム）
  const scale = interpolate(frame, [0, 100], [1, 1.1], {
    extrapolateRight: "clamp",
  });
  
  // テキストアニメーション
  const titleProgress = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  
  const subtitleOpacity = fadeIn(frame, 30, 25);
  
  return (
    <AbsoluteFill style={{ background: COLORS.black, overflow: "hidden" }}>
      {/* 背景画像（ケン・バーンズ） */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
        }}
      >
        <Img
          src={imageUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>
      
      {/* オーバーレイグラデーション */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(
            to right,
            rgba(0, 0, 0, 0.8) 0%,
            rgba(0, 0, 0, 0.4) 50%,
            rgba(0, 0, 0, 0.2) 100%
          )`,
        }}
      />
      
      {/* テキストコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        {/* タイトル */}
        <div
          style={{
            fontFamily: font,
            fontSize: 140,
            fontWeight: TYPOGRAPHY.weight.extrabold,
            color: COLORS.white,
            lineHeight: 0.9,
            letterSpacing: TYPOGRAPHY.tracking.tighter,
            transform: `scale(${titleProgress})`,
            transformOrigin: "left center",
          }}
        >
          {title}
        </div>
        
        {/* サブタイトル */}
        <div
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.xl,
            fontWeight: TYPOGRAPHY.weight.medium,
            color: COLORS.gray[400],
            marginTop: 20,
            opacity: subtitleOpacity,
          }}
        >
          {subtitle}
        </div>
      </div>
      
      <Vignette intensity={0.5} />
      <FilmGrain intensity={0.1} />
    </AbsoluteFill>
  );
};

// ===================
// シーン: 画像マスクリビール
// ===================
export const ImageScene_MaskReveal: React.FC<{
  imageUrl?: string;
  text?: string;
}> = ({
  imageUrl = IMAGES.abstract1,
  text = "REVEAL",
}) => {
  const frame = useCurrentFrame();
  
  // マスクの進行
  const maskProgress = lerp(frame, [0, 50], [0, 150], EASE.out);
  
  // テキストの表示
  const textProgress = lerp(frame, [30, 60], [0, 1], EASE.out);
  
  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* 画像（マスク付き） */}
      <AbsoluteFill
        style={{
          clipPath: `circle(${maskProgress}% at 50% 50%)`,
        }}
      >
        <Img
          src={imageUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        
        {/* オーバーレイ */}
        <AbsoluteFill
          style={{
            background: "rgba(0, 0, 0, 0.3)",
          }}
        />
      </AbsoluteFill>
      
      {/* 中央テキスト */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 120,
            fontWeight: TYPOGRAPHY.weight.extrabold,
            color: COLORS.white,
            letterSpacing: TYPOGRAPHY.tracking.tight,
            opacity: textProgress,
            transform: `scale(${0.8 + textProgress * 0.2})`,
            textShadow: "0 0 60px rgba(0,0,0,0.8)",
          }}
        >
          {text}
        </div>
      </AbsoluteFill>
      
      <Vignette intensity={0.4} />
    </AbsoluteFill>
  );
};

// ===================
// シーン: 画像パララックス（複数レイヤー）
// ===================
export const ImageScene_Parallax: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // パララックス速度
  const layer1X = frame * 0.3;
  const layer2X = frame * 0.6;
  const layer3X = frame * 1;
  
  const textProgress = spring({
    frame: frame - 15,
    fps,
    config: SPRING.default,
  });
  
  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* 背景レイヤー（遅い） */}
      <div
        style={{
          position: "absolute",
          left: -layer1X,
          top: 0,
          width: "150%",
          height: "100%",
          opacity: 0.3,
        }}
      >
        <Img
          src={IMAGES.minimal1}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(4px)",
          }}
        />
      </div>
      
      {/* 中間レイヤー */}
      <div
        style={{
          position: "absolute",
          right: 100 - layer2X,
          top: 150,
          width: 400,
          height: 250,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        <Img
          src={IMAGES.tech2}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      
      {/* 前景レイヤー（速い） */}
      <div
        style={{
          position: "absolute",
          left: 80 + layer3X * 0.2,
          bottom: 100,
          width: 350,
          height: 220,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        <Img
          src={IMAGES.tech3}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      
      {/* テキスト */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 80,
          transform: `scale(${textProgress})`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: TYPOGRAPHY.weight.bold,
            color: COLORS.white,
            lineHeight: 0.9,
          }}
        >
          LAYERS
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.md,
            color: COLORS.gray[500],
            marginTop: 15,
            letterSpacing: TYPOGRAPHY.tracking.wide,
          }}
        >
          Depth through motion
        </div>
      </div>
      
      <Vignette intensity={0.4} />
      <FilmGrain intensity={0.08} />
    </AbsoluteFill>
  );
};

// ===================
// シーン: 画像グリッド
// ===================
export const ImageScene_Grid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const images = [
    { src: IMAGES.tech1, delay: 0 },
    { src: IMAGES.tech2, delay: 5 },
    { src: IMAGES.tech3, delay: 10 },
    { src: IMAGES.minimal1, delay: 15 },
    { src: IMAGES.minimal2, delay: 20 },
    { src: IMAGES.abstract1, delay: 25 },
  ];
  
  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* グリッド */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          right: 60,
          bottom: 60,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: 15,
        }}
      >
        {images.map((img) => {
          const progress = spring({
            frame: frame - img.delay,
            fps,
            config: SPRING.bouncy,
          });
          
          const floatY = oscillate(frame, 0.02, 4, img.delay * 0.1);
          
          return (
            <div
              key={`grid-${img.delay}-${img.src.slice(-20)}`}
              style={{
                borderRadius: 8,
                overflow: "hidden",
                transform: `scale(${progress}) translateY(${floatY}px)`,
                opacity: progress,
              }}
            >
              <Img
                src={img.src}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          );
        })}
      </div>
      
      {/* タイトル（中央下） */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          opacity: fadeIn(frame, 40, 30),
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: TYPOGRAPHY.size.sm,
            color: COLORS.accent.primary,
            letterSpacing: TYPOGRAPHY.tracking.widest,
          }}
        >
          PORTFOLIO
        </div>
      </div>
      
      <FilmGrain intensity={0.06} />
    </AbsoluteFill>
  );
};

// ===================
// シーン: デュオトーン効果
// ===================
export const ImageScene_Duotone: React.FC<{
  imageUrl?: string;
  color1?: string;
  color2?: string;
  title?: string;
}> = ({
  imageUrl = IMAGES.minimal1,
  color1 = COLORS.accent.primary,
  color2 = COLORS.accent.tertiary,
  title = "STYLE",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const imageScale = interpolate(frame, [0, 100], [1.05, 1], {
    extrapolateRight: "clamp",
  });
  
  const titleProgress = spring({
    frame: frame - 10,
    fps,
    config: SPRING.bouncy,
  });
  
  return (
    <AbsoluteFill style={{ background: COLORS.black, overflow: "hidden" }}>
      {/* 画像 */}
      <AbsoluteFill
        style={{
          transform: `scale(${imageScale})`,
        }}
      >
        <Img
          src={imageUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "grayscale(100%) contrast(1.2)",
          }}
        />
      </AbsoluteFill>
      
      {/* デュオトーンオーバーレイ */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, ${color1}90, ${color2}90)`,
          mixBlendMode: "multiply",
        }}
      />
      
      {/* ライトオーバーレイ */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, ${color1}40, transparent, ${color2}40)`,
          mixBlendMode: "screen",
        }}
      />
      
      {/* テキスト */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 160,
            fontWeight: TYPOGRAPHY.weight.black,
            color: COLORS.white,
            letterSpacing: TYPOGRAPHY.tracking.tighter,
            transform: `scale(${titleProgress})`,
            textShadow: "0 0 80px rgba(0,0,0,0.5)",
          }}
        >
          {title}
        </div>
      </AbsoluteFill>
      
      <Vignette intensity={0.3} />
      <FilmGrain intensity={0.12} />
    </AbsoluteFill>
  );
};

// ===================
// シーン: 画像スプリット
// ===================
export const ImageScene_Split: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // スプリットアニメーション
  const splitProgress = spring({
    frame: frame - 5,
    fps,
    config: SPRING.default,
  });
  
  const leftX = interpolate(splitProgress, [0, 1], [-100, 0]);
  const rightX = interpolate(splitProgress, [0, 1], [100, 0]);
  
  const textProgress = spring({
    frame: frame - 30,
    fps,
    config: SPRING.bouncy,
  });
  
  return (
    <AbsoluteFill style={{ background: COLORS.gray[950], overflow: "hidden" }}>
      {/* 左半分 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "50%",
          height: "100%",
          overflow: "hidden",
          transform: `translateX(${leftX}%)`,
        }}
      >
        <Img
          src={IMAGES.tech1}
          style={{
            width: "200%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to right, transparent, ${COLORS.gray[950]})`,
          }}
        />
      </div>
      
      {/* 右半分 */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "50%",
          height: "100%",
          overflow: "hidden",
          transform: `translateX(${rightX}%)`,
        }}
      >
        <Img
          src={IMAGES.abstract1}
          style={{
            width: "200%",
            height: "100%",
            objectFit: "cover",
            marginLeft: "-100%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to left, transparent, ${COLORS.gray[950]})`,
          }}
        />
      </div>
      
      {/* 中央テキスト */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 100,
            fontWeight: TYPOGRAPHY.weight.extrabold,
            color: COLORS.white,
            letterSpacing: TYPOGRAPHY.tracking.tight,
            transform: `scale(${textProgress})`,
            textShadow: "0 0 60px rgba(0,0,0,0.8)",
          }}
        >
          SPLIT
        </div>
      </AbsoluteFill>
      
      {/* 中央の縦線 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: 2,
          height: "100%",
          background: COLORS.accent.primary,
          transform: "translateX(-50%)",
          opacity: splitProgress * 0.5,
        }}
      />
      
      <FilmGrain intensity={0.08} />
    </AbsoluteFill>
  );
};

// ===================
// シーン: 画像モーフィング風
// ===================
export const ImageScene_Morph: React.FC = () => {
  const frame = useCurrentFrame();
  
  // 2つの画像間の遷移
  const morphProgress = interpolate(
    frame,
    [0, 40, 60, 100],
    [0, 0, 1, 1],
    { extrapolateRight: "clamp" }
  );
  
  // マスクサイズ
  const maskSize = interpolate(morphProgress, [0, 1], [0, 150]);
  
  return (
    <AbsoluteFill style={{ background: COLORS.black, overflow: "hidden" }}>
      {/* 画像1（ベース） */}
      <AbsoluteFill>
        <Img
          src={IMAGES.tech1}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>
      
      {/* 画像2（マスク付きで上に重ねる） */}
      <AbsoluteFill
        style={{
          clipPath: `circle(${maskSize}% at 50% 50%)`,
        }}
      >
        <Img
          src={IMAGES.abstract1}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>
      
      {/* オーバーレイ */}
      <AbsoluteFill
        style={{
          background: "rgba(0, 0, 0, 0.3)",
        }}
      />
      
      {/* テキスト */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 80,
            fontWeight: TYPOGRAPHY.weight.bold,
            color: COLORS.white,
            letterSpacing: TYPOGRAPHY.tracking.tight,
            textShadow: "0 0 40px rgba(0,0,0,0.8)",
          }}
        >
          TRANSFORM
        </div>
      </AbsoluteFill>
      
      <Vignette intensity={0.4} />
      <FilmGrain intensity={0.1} />
    </AbsoluteFill>
  );
};
