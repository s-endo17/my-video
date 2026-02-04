/**
 * ACLI Promo Video - メインコンポジション
 * 
 * ProShowcaseAllのテンプレートを参考に構築
 */

import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, random, Audio, staticFile } from "remotion";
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

// グリッチトランジション
const GlitchTransition: React.FC<{ start: number; duration: number }> = ({ start, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - start;

  if (localFrame < 0 || localFrame > duration) return null;

  const intensity = interpolate(localFrame, [0, duration / 2, duration], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slices = 15;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: slices }).map((_, i) => {
        const sliceHeight = 100 / slices;
        const offsetX = (random(`glitch-x-${frame}-${i}`) - 0.5) * 100 * intensity;
        const showSlice = random(`glitch-show-${frame}-${i}`) > 0.3;
        const sliceKey = `glitch-slice-${start}-${i}`;

        return (
          <div
            key={sliceKey}
            style={{
              position: "absolute",
              left: 0,
              top: `${i * sliceHeight}%`,
              width: "100%",
              height: `${sliceHeight + 1}%`,
              background: random(`glitch-bg-${frame}-${i}`) > 0.5 ? C.primary : C.secondary,
              transform: `translateX(${offsetX}px)`,
              opacity: showSlice ? 0.7 * intensity : 0,
            }}
          />
        );
      })}

      {/* RGB分離 */}
      <AbsoluteFill
        style={{
          background: "rgba(255, 0, 0, 0.15)",
          mixBlendMode: "screen",
          transform: `translateX(${(random(`rgb-r-${frame}`) - 0.5) * 30 * intensity}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: "rgba(0, 255, 255, 0.15)",
          mixBlendMode: "screen",
          transform: `translateX(${(random(`rgb-c-${frame}`) - 0.5) * -30 * intensity}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

// フラッシュトランジション
const FlashTransition: React.FC<{ start: number; duration: number; color?: string }> = ({
  start,
  duration,
  color = C.white,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - start;

  if (localFrame < 0 || localFrame > duration) return null;

  const opacity = interpolate(localFrame, [0, duration * 0.3, duration], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: color,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ベースビデオコンテンツ（共通）
const VideoContent: React.FC = () => {
  return (
    <>
      {/* シーン1: タイトル */}
      <Sequence from={SCENE.title.start} durationInFrames={SCENE.title.duration}>
        <TitleScene />
      </Sequence>

      {/* トランジション: タイトル → 問題提起 */}
      <GlitchTransition start={SCENE.title.start + SCENE.title.duration - 15} duration={30} />

      {/* シーン2: 問題提起 */}
      <Sequence from={SCENE.problem.start} durationInFrames={SCENE.problem.duration}>
        <ProblemScene />
      </Sequence>

      {/* トランジション: 問題 → 解決策 */}
      <FlashTransition
        start={SCENE.problem.start + SCENE.problem.duration - 10}
        duration={20}
        color={C.primary}
      />

      {/* シーン3: 解決策 */}
      <Sequence from={SCENE.solution.start} durationInFrames={SCENE.solution.duration}>
        <SolutionScene />
      </Sequence>

      {/* トランジション: 解決策 → コードデモ */}
      <FlashTransition
        start={SCENE.solution.start + SCENE.solution.duration - 10}
        duration={20}
        color={C.secondary}
      />

      {/* シーン4: コードデモ */}
      <Sequence from={SCENE.codeDemo.start} durationInFrames={SCENE.codeDemo.duration}>
        <CodeDemoScene />
      </Sequence>

      {/* トランジション: コード → 機能 */}
      <FlashTransition
        start={SCENE.codeDemo.start + SCENE.codeDemo.duration - 10}
        duration={20}
        color={C.accent}
      />

      {/* シーン5: 機能紹介 */}
      <Sequence from={SCENE.features.start} durationInFrames={SCENE.features.duration}>
        <FeaturesScene />
      </Sequence>

      {/* トランジション: 機能 → インストール */}
      <FlashTransition
        start={SCENE.features.start + SCENE.features.duration - 10}
        duration={20}
      />

      {/* シーン6: インストール */}
      <Sequence from={SCENE.install.start} durationInFrames={SCENE.install.duration}>
        <InstallScene />
      </Sequence>

      {/* トランジション: インストール → エンディング */}
      <FlashTransition
        start={SCENE.install.start + SCENE.install.duration - 10}
        duration={20}
        color={C.primary}
      />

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
  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* ナレーション音声 */}
      <Audio src={staticFile("narration.mp3")} />
      
      {/* ビデオコンテンツ */}
      <VideoContent />
    </AbsoluteFill>
  );
};
