/**
 * UltimateMotion - メインコンポジション
 * 
 * すべての改善点を統合した究極のモーショングラフィックス：
 * - 継続的な動き（浮遊、パララックス）
 * - テクスチャ（ノイズ、グレイン）
 * - クリエイティブなトランジション
 * - 3D感/奥行き
 * - レイヤーの重なり
 * - 画面全体の活用
 */

import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
} from "remotion";

// シーン
import { Scene1_Opening, Scene2_Data, Scene3_Features } from "./scenes1";
import { Scene4_Statement, Scene5_Code, Scene6_Ending } from "./scenes2";

// トランジション
import {
  WipeTransition,
  CircleRevealTransition,
  GlitchTransition,
  FlashTransition,
  LineSweepTransition,
  useTransitionProgress,
} from "./transitions";

// ユーティリティ
import { COLORS } from "./utils";

// ===================
// シーンタイミング設定
// ===================
const SCENE_TIMING = {
  scene1: { start: 0, duration: 100 },      // オープニング
  scene2: { start: 100, duration: 95 },     // データ
  scene3: { start: 195, duration: 90 },     // 機能
  scene4: { start: 285, duration: 85 },     // ステートメント
  scene5: { start: 370, duration: 100 },    // コード
  scene6: { start: 470, duration: 100 },    // エンディング
};

const TOTAL_DURATION = 570; // 19秒 @ 30fps

// トランジション設定
const TRANSITION_DURATION = 20;

// ===================
// トランジションラッパー
// ===================
const TransitionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  
  // 各トランジションのタイミング
  const transitions = [
    {
      start: SCENE_TIMING.scene1.start + SCENE_TIMING.scene1.duration - TRANSITION_DURATION,
      type: "wipe" as const,
    },
    {
      start: SCENE_TIMING.scene2.start + SCENE_TIMING.scene2.duration - TRANSITION_DURATION,
      type: "circle" as const,
    },
    {
      start: SCENE_TIMING.scene3.start + SCENE_TIMING.scene3.duration - TRANSITION_DURATION,
      type: "glitch" as const,
    },
    {
      start: SCENE_TIMING.scene4.start + SCENE_TIMING.scene4.duration - TRANSITION_DURATION,
      type: "flash" as const,
    },
    {
      start: SCENE_TIMING.scene5.start + SCENE_TIMING.scene5.duration - TRANSITION_DURATION,
      type: "sweep" as const,
    },
  ];
  
  return (
    <>
      {transitions.map((t, i) => {
        const progress = useTransitionProgress(frame, t.start, TRANSITION_DURATION);
        
        if (progress <= 0 || progress >= 1) return null;
        
        switch (t.type) {
          case "wipe":
            return (
              <WipeTransition
                key={`trans-${i}`}
                progress={progress}
                direction="diagonal"
                color={COLORS.gray[950]}
              />
            );
          case "circle":
            return (
              <CircleRevealTransition
                key={`trans-${i}`}
                progress={progress}
                centerX="70%"
                centerY="30%"
                color={COLORS.gray[950]}
              />
            );
          case "glitch":
            return (
              <GlitchTransition
                key={`trans-${i}`}
                progress={progress}
                intensity={0.8}
              />
            );
          case "flash":
            return (
              <FlashTransition
                key={`trans-${i}`}
                progress={progress}
                color={COLORS.white}
                flashPoint={0.3}
              />
            );
          case "sweep":
            return (
              <LineSweepTransition
                key={`trans-${i}`}
                progress={progress}
                lineCount={15}
                color={COLORS.accent.primary}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
};

// ===================
// メインコンポジション
// ===================
export const UltimateMotion: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.gray[950] }}>
      {/* シーン1: オープニング */}
      <Sequence
        from={SCENE_TIMING.scene1.start}
        durationInFrames={SCENE_TIMING.scene1.duration}
      >
        <Scene1_Opening />
      </Sequence>
      
      {/* シーン2: データ */}
      <Sequence
        from={SCENE_TIMING.scene2.start}
        durationInFrames={SCENE_TIMING.scene2.duration}
      >
        <Scene2_Data />
      </Sequence>
      
      {/* シーン3: 機能 */}
      <Sequence
        from={SCENE_TIMING.scene3.start}
        durationInFrames={SCENE_TIMING.scene3.duration}
      >
        <Scene3_Features />
      </Sequence>
      
      {/* シーン4: ステートメント */}
      <Sequence
        from={SCENE_TIMING.scene4.start}
        durationInFrames={SCENE_TIMING.scene4.duration}
      >
        <Scene4_Statement />
      </Sequence>
      
      {/* シーン5: コード */}
      <Sequence
        from={SCENE_TIMING.scene5.start}
        durationInFrames={SCENE_TIMING.scene5.duration}
      >
        <Scene5_Code />
      </Sequence>
      
      {/* シーン6: エンディング */}
      <Sequence
        from={SCENE_TIMING.scene6.start}
        durationInFrames={SCENE_TIMING.scene6.duration}
      >
        <Scene6_Ending />
      </Sequence>
      
      {/* トランジションオーバーレイ */}
      <TransitionOverlay />
    </AbsoluteFill>
  );
};

// エクスポート
export { TOTAL_DURATION };

// 個別シーンもエクスポート（テスト/プレビュー用）
export {
  Scene1_Opening,
  Scene2_Data,
  Scene3_Features,
  Scene4_Statement,
  Scene5_Code,
  Scene6_Ending,
};
