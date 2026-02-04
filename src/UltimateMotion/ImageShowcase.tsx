/**
 * ImageShowcase - 画像を活用したモーショングラフィックス
 * 
 * 画像素材を中心としたテンプレート
 */

import React from "react";
import {
  AbsoluteFill,
  Sequence,
} from "remotion";

import {
  ImageScene_FullScreen,
  ImageScene_MaskReveal,
  ImageScene_Parallax,
  ImageScene_Grid,
  ImageScene_Duotone,
  ImageScene_Split,
  ImageScene_Morph,
} from "./scenesImage";

import { COLORS } from "./utils";

// ===================
// シーンタイミング
// ===================
const TIMING = {
  fullscreen: { start: 0, duration: 90 },
  maskReveal: { start: 90, duration: 80 },
  parallax: { start: 170, duration: 85 },
  grid: { start: 255, duration: 80 },
  duotone: { start: 335, duration: 75 },
  split: { start: 410, duration: 80 },
  morph: { start: 490, duration: 90 },
};

export const IMAGE_SHOWCASE_DURATION = 580; // 約19秒

// ===================
// メインコンポジション
// ===================
export const ImageShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.gray[950] }}>
      {/* シーン1: フルスクリーン画像 + テキスト */}
      <Sequence
        from={TIMING.fullscreen.start}
        durationInFrames={TIMING.fullscreen.duration}
      >
        <ImageScene_FullScreen
          title="VISUAL"
          subtitle="motion graphics with images"
        />
      </Sequence>
      
      {/* シーン2: マスクリビール */}
      <Sequence
        from={TIMING.maskReveal.start}
        durationInFrames={TIMING.maskReveal.duration}
      >
        <ImageScene_MaskReveal text="REVEAL" />
      </Sequence>
      
      {/* シーン3: パララックス */}
      <Sequence
        from={TIMING.parallax.start}
        durationInFrames={TIMING.parallax.duration}
      >
        <ImageScene_Parallax />
      </Sequence>
      
      {/* シーン4: グリッド */}
      <Sequence
        from={TIMING.grid.start}
        durationInFrames={TIMING.grid.duration}
      >
        <ImageScene_Grid />
      </Sequence>
      
      {/* シーン5: デュオトーン */}
      <Sequence
        from={TIMING.duotone.start}
        durationInFrames={TIMING.duotone.duration}
      >
        <ImageScene_Duotone title="STYLE" />
      </Sequence>
      
      {/* シーン6: スプリット */}
      <Sequence
        from={TIMING.split.start}
        durationInFrames={TIMING.split.duration}
      >
        <ImageScene_Split />
      </Sequence>
      
      {/* シーン7: モーフ */}
      <Sequence
        from={TIMING.morph.start}
        durationInFrames={TIMING.morph.duration}
      >
        <ImageScene_Morph />
      </Sequence>
    </AbsoluteFill>
  );
};
