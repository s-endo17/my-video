/**
 * ProScenes - 100種類のプロフェッショナルシーン集
 * 
 * 全てのアニメーションをまとめたショーケース
 */

import React from "react";
import { AbsoluteFill, Sequence } from "remotion";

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

// レイアウト/画面構成アニメーション (12)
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

// システムデモ/スクリーン操作アニメーション (12)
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

// 複数要素/リスト/箇条書きアニメーション (12)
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

// ===================
// シーン定義
// ===================
const SCENE_DURATION = 90; // 各シーン3秒

const scenes = [
  // テキストアニメーション (12)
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

  // シェイプアニメーション (10)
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

  // トランジションアニメーション (10)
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

  // データアニメーション (8)
  { id: "data-bar", Component: Data_BarChart },
  { id: "data-line", Component: Data_LineChart },
  { id: "data-pie", Component: Data_PieChart },
  { id: "data-stats", Component: Data_StatsCards },
  { id: "data-progress", Component: Data_ProgressBars },
  { id: "data-timeline", Component: Data_Timeline },
  { id: "data-ranking", Component: Data_Ranking },
  { id: "data-gauge", Component: Data_Gauge },

  // エフェクトアニメーション (10)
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

  // UIアニメーション (10)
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

  // ロゴアニメーション (10)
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

  // 背景アニメーション (10)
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

  // パーティクルアニメーション (10)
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

  // シネマティックアニメーション (10)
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

  // レイアウト/画面構成アニメーション (12)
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

  // システムデモ/スクリーン操作アニメーション (12)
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

  // 複数要素/リスト/箇条書きアニメーション (12)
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

// 総フレーム数
export const PRO_SHOWCASE_DURATION = scenes.length * SCENE_DURATION;

// ===================
// メインコンポジション
// ===================
export const ProShowcaseAll: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      {scenes.map((scene, index) => (
        <Sequence
          key={scene.id}
          from={index * SCENE_DURATION}
          durationInFrames={SCENE_DURATION}
        >
          <scene.Component />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// ===================
// 個別エクスポート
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
  // デモ/スクリーン操作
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
  // リスト/複数要素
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
};
