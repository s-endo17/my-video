import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { AcliPromo } from "./AcliPromo";
import { AcliPromoNew, AcliPromoNarrated, TOTAL_DURATION as ACLI_NEW_DURATION } from "./acli-promo";
import { UltimateShowcase, showcaseSchema } from "./UltimateShowcase";
import { NarratedShowcase } from "./NarratedShowcase";
import { SmartHRShowcase } from "./SmartHRShowcase";
import { CMShowcase } from "./CMShowcase";
import { ProShowcase } from "./ProShowcase";
import { MotionGraphics } from "./MotionGraphics";
import { ArtisticMotion } from "./ArtisticMotion";
import { ProMotion } from "./ProMotion";
import { UltimateMotion, TOTAL_DURATION as ULTIMATE_DURATION } from "./UltimateMotion";
import { ImageShowcase, IMAGE_SHOWCASE_DURATION } from "./UltimateMotion/ImageShowcase";
import { ProShowcaseAll, PRO_SHOWCASE_DURATION } from "./ProScenes";

// ナレーションデータを読み込み（存在する場合）
let narrationData: {
  fps: number;
  totalDuration: number;
  totalFrames: number;
  segments: Array<{
    id: string;
    text: string;
    startTime: number;
    endTime: number;
    startFrame: number;
    endFrame: number;
  }>;
} | undefined;

try {
  // ビルド時にJSONを読み込み（存在しない場合はundefined）
  narrationData = require("../public/narration.json");
} catch {
  // ファイルが存在しない場合はデフォルト値を使用
  narrationData = undefined;
}

// UltimateDemo Duration: ≈ 30.5 seconds at 30fps
// AcliPromo Duration: ≈ 29.3 seconds at 30fps
// UltimateShowcase Duration: ≈ 28.8 seconds at 30fps
// NarratedShowcase Duration: ナレーション生成後に自動調整される

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UltimateDemo"
        component={MyComposition}
        durationInFrames={915}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="AcliPromo"
        component={AcliPromo}
        durationInFrames={880}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="AcliPromoNew"
        component={AcliPromoNew}
        durationInFrames={ACLI_NEW_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="AcliPromoNarrated"
        component={AcliPromoNarrated}
        durationInFrames={ACLI_NEW_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="UltimateShowcase"
        component={UltimateShowcase}
        schema={showcaseSchema}
        defaultProps={{
          title: "REMOTION",
          subtitle: "Ultimate Showcase",
          accentColor: "#6366f1",
          showBgm: false,
        }}
        durationInFrames={865}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="NarratedShowcase"
        component={NarratedShowcase}
        defaultProps={{
          narrationData,
          showNarration: !!narrationData, // ナレーションデータがある場合のみ音声を再生
        }}
        durationInFrames={1405}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="SmartHRShowcase"
        component={SmartHRShowcase}
        durationInFrames={840}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="CMShowcase"
        component={CMShowcase}
        durationInFrames={510}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="ProShowcase"
        component={ProShowcase}
        durationInFrames={480}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="MotionGraphics"
        component={MotionGraphics}
        durationInFrames={480}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="ArtisticMotion"
        component={ArtisticMotion}
        durationInFrames={840}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="ProMotion"
        component={ProMotion}
        durationInFrames={540}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="UltimateMotion"
        component={UltimateMotion}
        durationInFrames={ULTIMATE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="ImageShowcase"
        component={ImageShowcase}
        durationInFrames={IMAGE_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="ProShowcaseAll"
        component={ProShowcaseAll}
        durationInFrames={PRO_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
