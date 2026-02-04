/**
 * ACLI Promo Video - メインコンポジション
 */

import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, Audio, staticFile } from "remotion";
import { SCENE, TOTAL_DURATION, C } from "./constants";
import {
  TitleScene,
  ProblemScene,
  SolutionScene,
  CodeDemoScene,
  FeaturesScene,
  InstallScene,
  EndingScene,
} from "./scenes";

export { TOTAL_DURATION };

// シンプルなフェードトランジション
const FadeTransition: React.FC<{ start: number; duration?: number }> = ({ 
  start, 
  duration = 15 
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - start;

  if (localFrame < 0 || localFrame > duration) return null;

  // フェードアウト→フェードイン（黒経由）
  const opacity = interpolate(localFrame, [0, duration / 2, duration], [0, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ベースビデオコンテンツ
const VideoContent: React.FC = () => {
  return (
    <>
      {/* シーン1: タイトル */}
      <Sequence from={SCENE.title.start} durationInFrames={SCENE.title.duration}>
        <TitleScene />
      </Sequence>

      {/* トランジション */}
      <FadeTransition start={SCENE.title.start + SCENE.title.duration - 10} />

      {/* シーン2: 問題提起 */}
      <Sequence from={SCENE.problem.start} durationInFrames={SCENE.problem.duration}>
        <ProblemScene />
      </Sequence>

      {/* トランジション */}
      <FadeTransition start={SCENE.problem.start + SCENE.problem.duration - 10} />

      {/* シーン3: 解決策 */}
      <Sequence from={SCENE.solution.start} durationInFrames={SCENE.solution.duration}>
        <SolutionScene />
      </Sequence>

      {/* トランジション */}
      <FadeTransition start={SCENE.solution.start + SCENE.solution.duration - 10} />

      {/* シーン4: コードデモ */}
      <Sequence from={SCENE.codeDemo.start} durationInFrames={SCENE.codeDemo.duration}>
        <CodeDemoScene />
      </Sequence>

      {/* トランジション */}
      <FadeTransition start={SCENE.codeDemo.start + SCENE.codeDemo.duration - 10} />

      {/* シーン5: 機能紹介 */}
      <Sequence from={SCENE.features.start} durationInFrames={SCENE.features.duration}>
        <FeaturesScene />
      </Sequence>

      {/* トランジション */}
      <FadeTransition start={SCENE.features.start + SCENE.features.duration - 10} />

      {/* シーン6: インストール */}
      <Sequence from={SCENE.install.start} durationInFrames={SCENE.install.duration}>
        <InstallScene />
      </Sequence>

      {/* トランジション */}
      <FadeTransition start={SCENE.install.start + SCENE.install.duration - 10} />

      {/* シーン7: エンディング */}
      <Sequence from={SCENE.ending.start} durationInFrames={SCENE.ending.duration}>
        <EndingScene />
      </Sequence>
    </>
  );
};

// 無声版
export const AcliPromoNew: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.black }}>
      <VideoContent />
    </AbsoluteFill>
  );
};

// ナレーション付き版
export const AcliPromoNarrated: React.FC = () => {
  const frame = useCurrentFrame();
  const silenceEnd = 15; // 最後0.5秒は無音
  const fadeOutStart = TOTAL_DURATION - 60 - silenceEnd;
  const fadeOutEnd = TOTAL_DURATION - silenceEnd;
  const bgmVolume = interpolate(
    frame,
    [fadeOutStart, fadeOutEnd],
    [0.3, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: C.black }}>
      <Audio src={staticFile("narration.mp3")} />
      <Audio src={staticFile("bgm.mp3")} volume={bgmVolume} />
      <VideoContent />
    </AbsoluteFill>
  );
};
