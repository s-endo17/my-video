/**
 * HighlightShowcase - remotion-scenes デモムービー
 *
 * ProScenesを参考に独立したコンポーネントとして自力実装
 */

import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  OpeningScene,
  FeaturesScene,
  BlobScene,
  BlurScene,
  GlitchScene,
  TypewriterScene,
  EndingScene,
} from "./scenes";

const NORMAL_DURATION = 60; // 2 seconds
const ENDING_DURATION = 90; // 3 seconds

// 7シーン構成
const scenes: Array<{ id: string; Component: React.FC; duration: number }> = [
  { id: "opening", Component: OpeningScene, duration: NORMAL_DURATION },
  { id: "features", Component: FeaturesScene, duration: NORMAL_DURATION },
  { id: "blob", Component: BlobScene, duration: NORMAL_DURATION },
  { id: "blur", Component: BlurScene, duration: NORMAL_DURATION },
  { id: "glitch", Component: GlitchScene, duration: NORMAL_DURATION },
  { id: "typewriter", Component: TypewriterScene, duration: NORMAL_DURATION },
  { id: "ending", Component: EndingScene, duration: ENDING_DURATION },
];

// 各シーンの開始フレームを計算
const getSceneStartFrames = () => {
  let currentFrame = 0;
  return scenes.map((scene) => {
    const start = currentFrame;
    currentFrame += scene.duration;
    return start;
  });
};

const sceneStartFrames = getSceneStartFrames();
const TOTAL_DURATION = sceneStartFrames[sceneStartFrames.length - 1] + scenes[scenes.length - 1].duration;

export const HighlightShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a0a" }}>
    {scenes.map((scene, index) => (
      <Sequence
        key={scene.id}
        from={sceneStartFrames[index]}
        durationInFrames={scene.duration}
      >
        <scene.Component />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const HIGHLIGHT_SHOWCASE_DURATION = TOTAL_DURATION;
