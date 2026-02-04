import "./index.css";
import { Composition } from "remotion";
import { AcliPromoNarrated, TOTAL_DURATION as ACLI_DURATION } from "./acli-promo";
import {
  // テーマ別コンポジション
  TextShowcase,
  TEXT_SHOWCASE_DURATION,
  ShapeShowcase,
  SHAPE_SHOWCASE_DURATION,
  TransitionShowcase,
  TRANSITION_SHOWCASE_DURATION,
  DataShowcase,
  DATA_SHOWCASE_DURATION,
  EffectShowcase,
  EFFECT_SHOWCASE_DURATION,
  UIShowcase,
  UI_SHOWCASE_DURATION,
  LogoShowcase,
  LOGO_SHOWCASE_DURATION,
  BackgroundShowcase,
  BACKGROUND_SHOWCASE_DURATION,
  ParticleShowcase,
  PARTICLE_SHOWCASE_DURATION,
  CinematicShowcase,
  CINEMATIC_SHOWCASE_DURATION,
  LayoutShowcase,
  LAYOUT_SHOWCASE_DURATION,
  DemoShowcase,
  DEMO_SHOWCASE_DURATION,
  ListShowcase,
  LIST_SHOWCASE_DURATION,
  ThemeShowcase,
  THEME_SHOWCASE_DURATION,
  RollerShowcase,
  ROLLER_SHOWCASE_DURATION,
  // 全シーン
  ProShowcaseAll,
  PRO_SHOWCASE_DURATION,
} from "./ProScenes";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Acli Promo */}
      <Composition
        id="AcliPromoNarrated"
        component={AcliPromoNarrated}
        durationInFrames={ACLI_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* ===== Pro Scenes（テーマ別） ===== */}

      {/* テキストアニメーション (12シーン) */}
      <Composition
        id="Pro-Text"
        component={TextShowcase}
        durationInFrames={TEXT_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* 形状アニメーション (10シーン) */}
      <Composition
        id="Pro-Shape"
        component={ShapeShowcase}
        durationInFrames={SHAPE_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* トランジション (10シーン) */}
      <Composition
        id="Pro-Transition"
        component={TransitionShowcase}
        durationInFrames={TRANSITION_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* データビジュアライゼーション (8シーン) */}
      <Composition
        id="Pro-Data"
        component={DataShowcase}
        durationInFrames={DATA_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* エフェクト (10シーン) */}
      <Composition
        id="Pro-Effect"
        component={EffectShowcase}
        durationInFrames={EFFECT_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* UIアニメーション (10シーン) */}
      <Composition
        id="Pro-UI"
        component={UIShowcase}
        durationInFrames={UI_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* ロゴアニメーション (10シーン) */}
      <Composition
        id="Pro-Logo"
        component={LogoShowcase}
        durationInFrames={LOGO_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* 背景アニメーション (10シーン) */}
      <Composition
        id="Pro-Background"
        component={BackgroundShowcase}
        durationInFrames={BACKGROUND_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* パーティクル (10シーン) */}
      <Composition
        id="Pro-Particle"
        component={ParticleShowcase}
        durationInFrames={PARTICLE_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* シネマティック (10シーン) */}
      <Composition
        id="Pro-Cinematic"
        component={CinematicShowcase}
        durationInFrames={CINEMATIC_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* レイアウト (12シーン) */}
      <Composition
        id="Pro-Layout"
        component={LayoutShowcase}
        durationInFrames={LAYOUT_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* システムデモ (12シーン) */}
      <Composition
        id="Pro-Demo"
        component={DemoShowcase}
        durationInFrames={DEMO_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* リスト/複数要素 (12シーン) */}
      <Composition
        id="Pro-List"
        component={ListShowcase}
        durationInFrames={LIST_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* デザインテーマ (16シーン) */}
      <Composition
        id="Pro-Theme"
        component={ThemeShowcase}
        durationInFrames={THEME_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* テキストローラー (12シーン) */}
      <Composition
        id="Pro-Roller"
        component={RollerShowcase}
        durationInFrames={ROLLER_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* 全164シーン */}
      <Composition
        id="Pro-All"
        component={ProShowcaseAll}
        durationInFrames={PRO_SHOWCASE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
