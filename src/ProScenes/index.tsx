/**
 * ProScenes - 146種類のプロフェッショナルシーン集
 *
 * テーマ別に分割されたショーケース
 */

import React from "react";
import { AbsoluteFill, Sequence } from "remotion";

// ===================
// インポート
// ===================

// テキストアニメーション (12)
import {
  Text_Kinetic,
  Text_Scramble,
  Text_Wave,
  Text_Split,
  Text_MaskReveal,
  Text_Glitch,
  Text_Neon,
  Text_3DFlip,
  Text_Typewriter,
  Text_Counter,
  Text_Gradient,
  Text_Explode,
} from "./textAnimations";

// シェイプアニメーション (10)
import {
  Shape_SpinningRings,
  Shape_Morphing,
  Shape_ParticleField,
  Shape_HexGrid,
  Shape_Ripples,
  Shape_3DCube,
  Shape_CircularProgress,
  Shape_Explosion,
  Shape_Helix,
  Shape_Mandala,
} from "./shapeAnimations";

// トランジションアニメーション (10)
import {
  Trans_Blinds,
  Trans_CircleWipe,
  Trans_DiagonalSlice,
  Trans_BoxReveal,
  Trans_LineSweep,
  Trans_Glitch,
  Trans_ZoomBlur,
  Trans_Flash,
  Trans_Shutter,
  Trans_LiquidMorph,
} from "./transitionAnimations";

// データアニメーション (8)
import {
  Data_BarChart,
  Data_LineChart,
  Data_PieChart,
  Data_StatsCards,
  Data_ProgressBars,
  Data_Timeline,
  Data_Ranking,
  Data_Gauge,
} from "./dataAnimations";

// エフェクトアニメーション (10)
import {
  Effect_FilmGrain,
  Effect_LightLeak,
  Effect_ChromaticAberration,
  Effect_Glow,
  Effect_DepthOfField,
  Effect_Noise,
  Effect_VHS,
  Effect_Matrix,
  Effect_Kaleidoscope,
  Effect_Duotone,
} from "./effectAnimations";

// UIアニメーション (10)
import {
  UI_Button,
  UI_Card,
  UI_Modal,
  UI_Toast,
  UI_Navigation,
  UI_Dropdown,
  UI_Toggle,
  UI_Loading,
  UI_Tabs,
  UI_Form,
} from "./uiAnimations";

// ロゴアニメーション (10)
import {
  Logo_Stroke,
  Logo_3DRotate,
  Logo_Particles,
  Logo_MaskReveal,
  Logo_Glitch,
  Logo_Morph,
  Logo_SplitScreen,
  Logo_LightTrail,
  Logo_Stamp,
  Logo_NeonSign,
} from "./logoAnimations";

// 背景アニメーション (10)
import {
  BG_FlowingGradient,
  BG_Waves,
  BG_Geometric,
  BG_Aurora,
  BG_Grid,
  BG_Radial,
  BG_Bokeh,
  BG_NoiseTexture,
  BG_MeshGradient,
  BG_PerspectiveGrid,
} from "./backgroundAnimations";

// パーティクルアニメーション (10)
import {
  Particle_Confetti,
  Particle_Snow,
  Particle_Sparks,
  Particle_Bubbles,
  Particle_ShootingStars,
  Particle_Smoke,
  Particle_Lightning,
  Particle_Sakura,
  Particle_Fireworks,
  Particle_MagneticField,
} from "./particleAnimations";

// シネマティックアニメーション (10)
import {
  Cinema_Epic,
  Cinema_Horror,
  Cinema_Romance,
  Cinema_Action,
  Cinema_Documentary,
  Cinema_SciFi,
  Cinema_Noir,
  Cinema_Anime,
  Cinema_Vintage,
  Cinema_MinimalEnd,
} from "./cinematicAnimations";

// レイアウトアニメーション (12)
import {
  Layout_Asymmetric,
  Layout_GiantNumber,
  Layout_SplitContrast,
  Layout_OffGrid,
  Layout_FullscreenType,
  Layout_MultiColumn,
  Layout_VerticalMix,
  Layout_FrameInFrame,
  Layout_Diagonal,
  Layout_Whitespace,
  Layout_GridBreak,
  Layout_Layered,
} from "./layoutAnimations";

// デモアニメーション (12)
import {
  Demo_CursorClick,
  Demo_Scroll,
  Demo_ZoomFocus,
  Demo_TextInput,
  Demo_DragDrop,
  Demo_Tooltip,
  Demo_PageTransition,
  Demo_MenuExpand,
  Demo_Modal,
  Demo_Wizard,
  Demo_SearchFilter,
  Demo_AddressBar,
} from "./demoAnimations";

// リストアニメーション (12)
import {
  List_Asymmetric3,
  List_NumberedVertical,
  List_Staggered,
  List_FullscreenSequence,
  List_MinimalLeft,
  List_StatsFocused,
  List_Timeline,
  List_UnevenGrid,
  List_TwoColumnCompare,
  List_SimpleText,
  List_HorizontalPeek,
  List_HeroWithList,
} from "./listAnimations";

// デザインテーマアニメーション (16)
import {
  Theme_Minimalist,
  Theme_Neobrutalism,
  Theme_Glassmorphism,
  Theme_Cyberpunk,
  Theme_Japanese,
  Theme_Retro,
  Theme_Luxury,
  Theme_Pop,
  Theme_DarkMode,
  Theme_Gradient,
  Theme_Tech,
  Theme_Isometric,
  Theme_Natural,
  Theme_Monochrome,
  Theme_Neumorphism,
  Theme_Boho,
  Theme_3DGlass,
  Theme_Vaporwave,
  Theme_ArtDeco,
  Theme_Memphis,
  Theme_Swiss,
  Theme_Neon,
  Theme_Holographic,
  Theme_PaperCut,
  Theme_Cosmic,
  Theme_Industrial,
  Theme_Watercolor,
  Theme_Duotone,
  Theme_Bauhaus,
  Theme_Organic,
  Theme_BrutalistWeb,
  Theme_GeometricAbstract,
} from "./themeAnimations";

// テキストローラーアニメーション (22)
import {
  Roller_SlotMachine,
  Roller_Flip,
  Roller_FadeSlide,
  Roller_Blur,
  Roller_ScaleBounce,
  Roller_Glitch,
  Roller_Wave,
  Roller_Typewriter,
  Roller_Liquid,
  Roller_VerticalList,
  Roller_Drum,
  Roller_MaskSlide,
  Roller_SlotReveal,
  Roller_DramaticStop,
  Roller_MultiSlot,
  Roller_Countdown,
  Roller_OutlineHighlight,
  Roller_PerspectiveStripes,
  Roller_Shuffle,
  Roller_3DCarousel,
  Roller_SplitFlap,
  Roller_GradientWave,
} from "./textRollerAnimations";

// リキッドアニメーション (10)
import {
  Liquid_InkSplash,
  Liquid_Blob,
  Liquid_Swirl,
  Liquid_Splatter,
  Liquid_CalligraphyInk,
  Liquid_WaterDrop,
  Liquid_MorphBlob,
  Liquid_FluidWave,
  Liquid_OilSpill,
  Liquid_PaintDrip,
} from "./liquidAnimations";

// ===================
// 定数
// ===================
const SCENE_DURATION = 90; // 各シーン3秒
const ROLLER_SCENE_DURATION = 120; // ローラーシーンは4秒（時間がかかる演出向け）

// ===================
// テーマ別シーン配列
// ===================
const textScenes = [
  { id: "text-kinetic", Component: Text_Kinetic },
  { id: "text-scramble", Component: Text_Scramble },
  { id: "text-wave", Component: Text_Wave },
  { id: "text-split", Component: Text_Split },
  { id: "text-mask", Component: Text_MaskReveal },
  { id: "text-glitch", Component: Text_Glitch },
  { id: "text-neon", Component: Text_Neon },
  { id: "text-3dflip", Component: Text_3DFlip },
  { id: "text-typewriter", Component: Text_Typewriter },
  { id: "text-counter", Component: Text_Counter },
  { id: "text-gradient", Component: Text_Gradient },
  { id: "text-explode", Component: Text_Explode },
];

const shapeScenes = [
  { id: "shape-rings", Component: Shape_SpinningRings },
  { id: "shape-morph", Component: Shape_Morphing },
  { id: "shape-particles", Component: Shape_ParticleField },
  { id: "shape-hex", Component: Shape_HexGrid },
  { id: "shape-ripples", Component: Shape_Ripples },
  { id: "shape-cube", Component: Shape_3DCube },
  { id: "shape-progress", Component: Shape_CircularProgress },
  { id: "shape-explosion", Component: Shape_Explosion },
  { id: "shape-helix", Component: Shape_Helix },
  { id: "shape-mandala", Component: Shape_Mandala },
];

const transitionScenes = [
  { id: "trans-blinds", Component: Trans_Blinds },
  { id: "trans-circle", Component: Trans_CircleWipe },
  { id: "trans-diagonal", Component: Trans_DiagonalSlice },
  { id: "trans-box", Component: Trans_BoxReveal },
  { id: "trans-line", Component: Trans_LineSweep },
  { id: "trans-glitch", Component: Trans_Glitch },
  { id: "trans-zoom", Component: Trans_ZoomBlur },
  { id: "trans-flash", Component: Trans_Flash },
  { id: "trans-shutter", Component: Trans_Shutter },
  { id: "trans-liquid", Component: Trans_LiquidMorph },
];

const dataScenes = [
  { id: "data-bar", Component: Data_BarChart },
  { id: "data-line", Component: Data_LineChart },
  { id: "data-pie", Component: Data_PieChart },
  { id: "data-stats", Component: Data_StatsCards },
  { id: "data-progress", Component: Data_ProgressBars },
  { id: "data-timeline", Component: Data_Timeline },
  { id: "data-ranking", Component: Data_Ranking },
  { id: "data-gauge", Component: Data_Gauge },
];

const effectScenes = [
  { id: "effect-grain", Component: Effect_FilmGrain },
  { id: "effect-leak", Component: Effect_LightLeak },
  { id: "effect-chroma", Component: Effect_ChromaticAberration },
  { id: "effect-glow", Component: Effect_Glow },
  { id: "effect-dof", Component: Effect_DepthOfField },
  { id: "effect-noise", Component: Effect_Noise },
  { id: "effect-vhs", Component: Effect_VHS },
  { id: "effect-matrix", Component: Effect_Matrix },
  { id: "effect-kaleidoscope", Component: Effect_Kaleidoscope },
  { id: "effect-duotone", Component: Effect_Duotone },
];

const uiScenes = [
  { id: "ui-button", Component: UI_Button },
  { id: "ui-card", Component: UI_Card },
  { id: "ui-modal", Component: UI_Modal },
  { id: "ui-toast", Component: UI_Toast },
  { id: "ui-navigation", Component: UI_Navigation },
  { id: "ui-dropdown", Component: UI_Dropdown },
  { id: "ui-toggle", Component: UI_Toggle },
  { id: "ui-loading", Component: UI_Loading },
  { id: "ui-tabs", Component: UI_Tabs },
  { id: "ui-form", Component: UI_Form },
];

const logoScenes = [
  { id: "logo-stroke", Component: Logo_Stroke },
  { id: "logo-3drotate", Component: Logo_3DRotate },
  { id: "logo-particles", Component: Logo_Particles },
  { id: "logo-maskreveal", Component: Logo_MaskReveal },
  { id: "logo-glitch", Component: Logo_Glitch },
  { id: "logo-morph", Component: Logo_Morph },
  { id: "logo-split", Component: Logo_SplitScreen },
  { id: "logo-lighttrail", Component: Logo_LightTrail },
  { id: "logo-stamp", Component: Logo_Stamp },
  { id: "logo-neon", Component: Logo_NeonSign },
];

const backgroundScenes = [
  { id: "bg-gradient", Component: BG_FlowingGradient },
  { id: "bg-waves", Component: BG_Waves },
  { id: "bg-geometric", Component: BG_Geometric },
  { id: "bg-aurora", Component: BG_Aurora },
  { id: "bg-grid", Component: BG_Grid },
  { id: "bg-radial", Component: BG_Radial },
  { id: "bg-bokeh", Component: BG_Bokeh },
  { id: "bg-noise", Component: BG_NoiseTexture },
  { id: "bg-mesh", Component: BG_MeshGradient },
  { id: "bg-perspective", Component: BG_PerspectiveGrid },
];

const particleScenes = [
  { id: "particle-confetti", Component: Particle_Confetti },
  { id: "particle-snow", Component: Particle_Snow },
  { id: "particle-sparks", Component: Particle_Sparks },
  { id: "particle-bubbles", Component: Particle_Bubbles },
  { id: "particle-stars", Component: Particle_ShootingStars },
  { id: "particle-smoke", Component: Particle_Smoke },
  { id: "particle-lightning", Component: Particle_Lightning },
  { id: "particle-sakura", Component: Particle_Sakura },
  { id: "particle-fireworks", Component: Particle_Fireworks },
  { id: "particle-magnetic", Component: Particle_MagneticField },
];

const cinematicScenes = [
  { id: "cinema-epic", Component: Cinema_Epic },
  { id: "cinema-horror", Component: Cinema_Horror },
  { id: "cinema-romance", Component: Cinema_Romance },
  { id: "cinema-action", Component: Cinema_Action },
  { id: "cinema-documentary", Component: Cinema_Documentary },
  { id: "cinema-scifi", Component: Cinema_SciFi },
  { id: "cinema-noir", Component: Cinema_Noir },
  { id: "cinema-anime", Component: Cinema_Anime },
  { id: "cinema-vintage", Component: Cinema_Vintage },
  { id: "cinema-minimal", Component: Cinema_MinimalEnd },
];

const layoutScenes = [
  { id: "layout-asymmetric", Component: Layout_Asymmetric },
  { id: "layout-giantnumber", Component: Layout_GiantNumber },
  { id: "layout-split", Component: Layout_SplitContrast },
  { id: "layout-offgrid", Component: Layout_OffGrid },
  { id: "layout-fullscreen", Component: Layout_FullscreenType },
  { id: "layout-multicolumn", Component: Layout_MultiColumn },
  { id: "layout-verticalmix", Component: Layout_VerticalMix },
  { id: "layout-frameinframe", Component: Layout_FrameInFrame },
  { id: "layout-diagonal", Component: Layout_Diagonal },
  { id: "layout-whitespace", Component: Layout_Whitespace },
  { id: "layout-gridbreak", Component: Layout_GridBreak },
  { id: "layout-layered", Component: Layout_Layered },
];

const demoScenes = [
  { id: "demo-cursorclick", Component: Demo_CursorClick },
  { id: "demo-scroll", Component: Demo_Scroll },
  { id: "demo-zoomfocus", Component: Demo_ZoomFocus },
  { id: "demo-textinput", Component: Demo_TextInput },
  { id: "demo-dragdrop", Component: Demo_DragDrop },
  { id: "demo-tooltip", Component: Demo_Tooltip },
  { id: "demo-pagetransition", Component: Demo_PageTransition },
  { id: "demo-menuexpand", Component: Demo_MenuExpand },
  { id: "demo-modal", Component: Demo_Modal },
  { id: "demo-wizard", Component: Demo_Wizard },
  { id: "demo-searchfilter", Component: Demo_SearchFilter },
  { id: "demo-addressbar", Component: Demo_AddressBar },
];

const listScenes = [
  { id: "list-asymmetric3", Component: List_Asymmetric3 },
  { id: "list-numberedvertical", Component: List_NumberedVertical },
  { id: "list-staggered", Component: List_Staggered },
  { id: "list-fullscreensequence", Component: List_FullscreenSequence },
  { id: "list-minimalleft", Component: List_MinimalLeft },
  { id: "list-statsfocused", Component: List_StatsFocused },
  { id: "list-timeline", Component: List_Timeline },
  { id: "list-unevengrid", Component: List_UnevenGrid },
  { id: "list-twocolumncompare", Component: List_TwoColumnCompare },
  { id: "list-simpletext", Component: List_SimpleText },
  { id: "list-horizontalpeek", Component: List_HorizontalPeek },
  { id: "list-herowithlist", Component: List_HeroWithList },
];

const themeScenes = [
  { id: "theme-minimalist", Component: Theme_Minimalist },
  { id: "theme-neobrutalism", Component: Theme_Neobrutalism },
  { id: "theme-glassmorphism", Component: Theme_Glassmorphism },
  { id: "theme-cyberpunk", Component: Theme_Cyberpunk },
  { id: "theme-japanese", Component: Theme_Japanese },
  { id: "theme-retro", Component: Theme_Retro },
  { id: "theme-luxury", Component: Theme_Luxury },
  { id: "theme-pop", Component: Theme_Pop },
  { id: "theme-darkmode", Component: Theme_DarkMode },
  { id: "theme-gradient", Component: Theme_Gradient },
  { id: "theme-tech", Component: Theme_Tech },
  { id: "theme-isometric", Component: Theme_Isometric },
  { id: "theme-natural", Component: Theme_Natural },
  { id: "theme-monochrome", Component: Theme_Monochrome },
  { id: "theme-neumorphism", Component: Theme_Neumorphism },
  { id: "theme-boho", Component: Theme_Boho },
  { id: "theme-3dglass", Component: Theme_3DGlass },
  { id: "theme-vaporwave", Component: Theme_Vaporwave },
  { id: "theme-artdeco", Component: Theme_ArtDeco },
  { id: "theme-memphis", Component: Theme_Memphis },
  { id: "theme-swiss", Component: Theme_Swiss },
  { id: "theme-neon", Component: Theme_Neon },
  { id: "theme-holographic", Component: Theme_Holographic },
  { id: "theme-papercut", Component: Theme_PaperCut },
  { id: "theme-cosmic", Component: Theme_Cosmic },
  { id: "theme-industrial", Component: Theme_Industrial },
  { id: "theme-watercolor", Component: Theme_Watercolor },
  { id: "theme-duotone", Component: Theme_Duotone },
  { id: "theme-bauhaus", Component: Theme_Bauhaus },
  { id: "theme-organic", Component: Theme_Organic },
  { id: "theme-brutalistweb", Component: Theme_BrutalistWeb },
  { id: "theme-geometricabstract", Component: Theme_GeometricAbstract },
];

const rollerScenes = [
  { id: "roller-slotmachine", Component: Roller_SlotMachine },
  { id: "roller-flip", Component: Roller_Flip },
  { id: "roller-fadeslide", Component: Roller_FadeSlide },
  { id: "roller-blur", Component: Roller_Blur },
  { id: "roller-scalebounce", Component: Roller_ScaleBounce },
  { id: "roller-glitch", Component: Roller_Glitch },
  { id: "roller-wave", Component: Roller_Wave },
  { id: "roller-typewriter", Component: Roller_Typewriter },
  { id: "roller-liquid", Component: Roller_Liquid },
  { id: "roller-verticallist", Component: Roller_VerticalList },
  { id: "roller-drum", Component: Roller_Drum },
  { id: "roller-maskslide", Component: Roller_MaskSlide },
  { id: "roller-slotreveal", Component: Roller_SlotReveal },
  { id: "roller-dramaticstop", Component: Roller_DramaticStop },
  { id: "roller-multislot", Component: Roller_MultiSlot },
  { id: "roller-countdown", Component: Roller_Countdown },
  { id: "roller-outlinehighlight", Component: Roller_OutlineHighlight },
  { id: "roller-perspectivestripes", Component: Roller_PerspectiveStripes },
  { id: "roller-shuffle", Component: Roller_Shuffle },
  { id: "roller-3dcarousel", Component: Roller_3DCarousel },
  { id: "roller-splitflap", Component: Roller_SplitFlap },
  { id: "roller-gradientwave", Component: Roller_GradientWave },
];

const liquidScenes = [
  { id: "liquid-inksplash", Component: Liquid_InkSplash },
  { id: "liquid-blob", Component: Liquid_Blob },
  { id: "liquid-swirl", Component: Liquid_Swirl },
  { id: "liquid-splatter", Component: Liquid_Splatter },
  { id: "liquid-calligraphy", Component: Liquid_CalligraphyInk },
  { id: "liquid-waterdrop", Component: Liquid_WaterDrop },
  { id: "liquid-morphblob", Component: Liquid_MorphBlob },
  { id: "liquid-fluidwave", Component: Liquid_FluidWave },
  { id: "liquid-oilspill", Component: Liquid_OilSpill },
  { id: "liquid-paintdrip", Component: Liquid_PaintDrip },
];

// 全シーン
const allScenes = [
  ...textScenes,
  ...shapeScenes,
  ...transitionScenes,
  ...dataScenes,
  ...effectScenes,
  ...uiScenes,
  ...logoScenes,
  ...backgroundScenes,
  ...particleScenes,
  ...cinematicScenes,
  ...layoutScenes,
  ...demoScenes,
  ...listScenes,
  ...themeScenes,
  ...rollerScenes,
  ...liquidScenes,
];

// ===================
// Duration エクスポート
// ===================
export const TEXT_SHOWCASE_DURATION = textScenes.length * SCENE_DURATION;
export const SHAPE_SHOWCASE_DURATION = shapeScenes.length * SCENE_DURATION;
export const TRANSITION_SHOWCASE_DURATION = transitionScenes.length * SCENE_DURATION;
export const DATA_SHOWCASE_DURATION = dataScenes.length * SCENE_DURATION;
export const EFFECT_SHOWCASE_DURATION = effectScenes.length * SCENE_DURATION;
export const UI_SHOWCASE_DURATION = uiScenes.length * SCENE_DURATION;
export const LOGO_SHOWCASE_DURATION = logoScenes.length * SCENE_DURATION;
export const BACKGROUND_SHOWCASE_DURATION = backgroundScenes.length * SCENE_DURATION;
export const PARTICLE_SHOWCASE_DURATION = particleScenes.length * SCENE_DURATION;
export const CINEMATIC_SHOWCASE_DURATION = cinematicScenes.length * SCENE_DURATION;
export const LAYOUT_SHOWCASE_DURATION = layoutScenes.length * SCENE_DURATION;
export const DEMO_SHOWCASE_DURATION = demoScenes.length * SCENE_DURATION;
export const LIST_SHOWCASE_DURATION = listScenes.length * SCENE_DURATION;
export const THEME_SHOWCASE_DURATION = themeScenes.length * SCENE_DURATION;
export const ROLLER_SHOWCASE_DURATION = rollerScenes.length * ROLLER_SCENE_DURATION;
export const LIQUID_SHOWCASE_DURATION = liquidScenes.length * SCENE_DURATION;
export const PRO_SHOWCASE_DURATION = allScenes.length * SCENE_DURATION;

// ===================
// ショーケースファクトリー
// ===================
const createShowcase = (
  scenes: Array<{ id: string; Component: React.FC<{ startDelay?: number }> }>,
  duration: number = SCENE_DURATION
) => {
  const Showcase: React.FC = () => (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      {scenes.map((scene, index) => (
        <Sequence
          key={scene.id}
          from={index * duration}
          durationInFrames={duration}
        >
          <scene.Component />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
  return Showcase;
};

// ===================
// テーマ別ショーケース
// ===================
export const TextShowcase = createShowcase(textScenes);
export const ShapeShowcase = createShowcase(shapeScenes);
export const TransitionShowcase = createShowcase(transitionScenes);
export const DataShowcase = createShowcase(dataScenes);
export const EffectShowcase = createShowcase(effectScenes);
export const UIShowcase = createShowcase(uiScenes);
export const LogoShowcase = createShowcase(logoScenes);
export const BackgroundShowcase = createShowcase(backgroundScenes);
export const ParticleShowcase = createShowcase(particleScenes);
export const CinematicShowcase = createShowcase(cinematicScenes);
export const LayoutShowcase = createShowcase(layoutScenes);
export const DemoShowcase = createShowcase(demoScenes);
export const ListShowcase = createShowcase(listScenes);
export const ThemeShowcase = createShowcase(themeScenes);
export const RollerShowcase = createShowcase(rollerScenes, ROLLER_SCENE_DURATION);
export const LiquidShowcase = createShowcase(liquidScenes);

// ===================
// 全シーンショーケース
// ===================
export const ProShowcaseAll = createShowcase(allScenes);

// ===================
// 個別エクスポート（必要に応じて使用）
// ===================
export {
  // テキスト
  Text_Kinetic,
  Text_Scramble,
  Text_Wave,
  Text_Split,
  Text_MaskReveal,
  Text_Glitch,
  Text_Neon,
  Text_3DFlip,
  Text_Typewriter,
  Text_Counter,
  Text_Gradient,
  Text_Explode,
  // シェイプ
  Shape_SpinningRings,
  Shape_Morphing,
  Shape_ParticleField,
  Shape_HexGrid,
  Shape_Ripples,
  Shape_3DCube,
  Shape_CircularProgress,
  Shape_Explosion,
  Shape_Helix,
  Shape_Mandala,
  // トランジション
  Trans_Blinds,
  Trans_CircleWipe,
  Trans_DiagonalSlice,
  Trans_BoxReveal,
  Trans_LineSweep,
  Trans_Glitch,
  Trans_ZoomBlur,
  Trans_Flash,
  Trans_Shutter,
  Trans_LiquidMorph,
  // データ
  Data_BarChart,
  Data_LineChart,
  Data_PieChart,
  Data_StatsCards,
  Data_ProgressBars,
  Data_Timeline,
  Data_Ranking,
  Data_Gauge,
  // エフェクト
  Effect_FilmGrain,
  Effect_LightLeak,
  Effect_ChromaticAberration,
  Effect_Glow,
  Effect_DepthOfField,
  Effect_Noise,
  Effect_VHS,
  Effect_Matrix,
  Effect_Kaleidoscope,
  Effect_Duotone,
  // UI
  UI_Button,
  UI_Card,
  UI_Modal,
  UI_Toast,
  UI_Navigation,
  UI_Dropdown,
  UI_Toggle,
  UI_Loading,
  UI_Tabs,
  UI_Form,
  // ロゴ
  Logo_Stroke,
  Logo_3DRotate,
  Logo_Particles,
  Logo_MaskReveal,
  Logo_Glitch,
  Logo_Morph,
  Logo_SplitScreen,
  Logo_LightTrail,
  Logo_Stamp,
  Logo_NeonSign,
  // 背景
  BG_FlowingGradient,
  BG_Waves,
  BG_Geometric,
  BG_Aurora,
  BG_Grid,
  BG_Radial,
  BG_Bokeh,
  BG_NoiseTexture,
  BG_MeshGradient,
  BG_PerspectiveGrid,
  // パーティクル
  Particle_Confetti,
  Particle_Snow,
  Particle_Sparks,
  Particle_Bubbles,
  Particle_ShootingStars,
  Particle_Smoke,
  Particle_Lightning,
  Particle_Sakura,
  Particle_Fireworks,
  Particle_MagneticField,
  // シネマティック
  Cinema_Epic,
  Cinema_Horror,
  Cinema_Romance,
  Cinema_Action,
  Cinema_Documentary,
  Cinema_SciFi,
  Cinema_Noir,
  Cinema_Anime,
  Cinema_Vintage,
  Cinema_MinimalEnd,
  // レイアウト
  Layout_Asymmetric,
  Layout_GiantNumber,
  Layout_SplitContrast,
  Layout_OffGrid,
  Layout_FullscreenType,
  Layout_MultiColumn,
  Layout_VerticalMix,
  Layout_FrameInFrame,
  Layout_Diagonal,
  Layout_Whitespace,
  Layout_GridBreak,
  Layout_Layered,
  // デモ
  Demo_CursorClick,
  Demo_Scroll,
  Demo_ZoomFocus,
  Demo_TextInput,
  Demo_DragDrop,
  Demo_Tooltip,
  Demo_PageTransition,
  Demo_MenuExpand,
  Demo_Modal,
  Demo_Wizard,
  Demo_SearchFilter,
  Demo_AddressBar,
  // リスト
  List_Asymmetric3,
  List_NumberedVertical,
  List_Staggered,
  List_FullscreenSequence,
  List_MinimalLeft,
  List_StatsFocused,
  List_Timeline,
  List_UnevenGrid,
  List_TwoColumnCompare,
  List_SimpleText,
  List_HorizontalPeek,
  List_HeroWithList,
  // テーマ
  Theme_Minimalist,
  Theme_Neobrutalism,
  Theme_Glassmorphism,
  Theme_Cyberpunk,
  Theme_Japanese,
  Theme_Retro,
  Theme_Luxury,
  Theme_Pop,
  Theme_DarkMode,
  Theme_Gradient,
  Theme_Tech,
  Theme_Isometric,
  Theme_Natural,
  Theme_Monochrome,
  Theme_Neumorphism,
  Theme_Boho,
  Theme_3DGlass,
  Theme_Vaporwave,
  Theme_ArtDeco,
  Theme_Memphis,
  Theme_Swiss,
  Theme_Neon,
  Theme_Holographic,
  Theme_PaperCut,
  Theme_Cosmic,
  Theme_Industrial,
  Theme_Watercolor,
  Theme_Duotone,
  Theme_Bauhaus,
  Theme_Organic,
  Theme_BrutalistWeb,
  Theme_GeometricAbstract,
  // テキストローラー
  Roller_SlotMachine,
  Roller_Flip,
  Roller_FadeSlide,
  Roller_Blur,
  Roller_ScaleBounce,
  Roller_Glitch,
  Roller_Wave,
  Roller_Typewriter,
  Roller_Liquid,
  Roller_VerticalList,
  Roller_Drum,
  Roller_MaskSlide,
  Roller_SlotReveal,
  Roller_DramaticStop,
  Roller_MultiSlot,
  Roller_Countdown,
  Roller_OutlineHighlight,
  Roller_PerspectiveStripes,
  Roller_Shuffle,
  Roller_3DCarousel,
  Roller_SplitFlap,
  Roller_GradientWave,
  // リキッド
  Liquid_InkSplash,
  Liquid_Blob,
  Liquid_Swirl,
  Liquid_Splatter,
  Liquid_CalligraphyInk,
  Liquid_WaterDrop,
  Liquid_MorphBlob,
  Liquid_FluidWave,
  Liquid_OilSpill,
  Liquid_PaintDrip,
};
