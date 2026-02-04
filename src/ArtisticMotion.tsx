/**
 * 芸術的なモーショングラフィックス
 * 
 * チープなエフェクト（やらない）：
 * - フェードイン
 * - 下からスライド
 * - 単純なスケール
 * 
 * 芸術的なエフェクト（やる）：
 * - マスクワイプ（様々な形状）
 * - ストローク→フィル
 * - ブラー→シャープ
 * - 分割して別々に動く
 * - 予想外の方向から
 * - 有機的な動き
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from "remotion";

const { fontFamily: font } = loadInter();

const C = {
  black: "#000000",
  white: "#ffffff",
  gray: "#666666",
};

const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.87, 0, 0.13, 1),
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
};

// ===================
// 芸術的エフェクト1: 斜めマスクワイプ
// ===================
const Scene1_DiagonalWipe: React.FC = () => {
  const frame = useCurrentFrame();

  // 斜めのクリップパスで徐々に現れる
  const wipeProgress = interpolate(frame, [0, 40], [0, 100], {
    extrapolateRight: "clamp",
    easing: ease.smooth,
  });

  // 2つ目のテキストは逆方向から
  const wipeProgress2 = interpolate(frame, [15, 55], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.smooth,
  });

  return (
    <AbsoluteFill style={{ background: C.black }}>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: "40%",
        }}
      >
        {/* DIAGONAL - 左上から右下へワイプ */}
        <div
          style={{
            fontFamily: font,
            fontSize: 120,
            fontWeight: 700,
            color: C.white,
            letterSpacing: -4,
            clipPath: `polygon(0 0, ${wipeProgress}% 0, ${wipeProgress - 20}% 100%, 0 100%)`,
          }}
        >
          DIAGONAL
        </div>

        {/* REVEAL - 右下から左上へワイプ */}
        <div
          style={{
            fontFamily: font,
            fontSize: 120,
            fontWeight: 700,
            color: C.white,
            letterSpacing: -4,
            marginTop: -20,
            clipPath: `polygon(${100 - wipeProgress2}% 0, 100% 0, 100% 100%, ${100 - wipeProgress2 + 20}% 100%)`,
          }}
        >
          REVEAL
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト2: ストローク→フィル
// ===================
const Scene2_StrokeToFill: React.FC = () => {
  const frame = useCurrentFrame();

  // ストロークのダッシュオフセット
  const strokeProgress = interpolate(frame, [0, 50], [100, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // フィルの不透明度
  const fillOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.smooth,
  });

  // ストロークの不透明度（フィル後にフェードアウト）
  const strokeOpacity = interpolate(frame, [60, 80], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const text = "STROKE";

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ position: "relative" }}>
        {/* フィル（後から現れる） */}
        <div
          style={{
            fontFamily: font,
            fontSize: 160,
            fontWeight: 800,
            color: C.white,
            letterSpacing: -6,
            opacity: fillOpacity,
          }}
        >
          {text}
        </div>

        {/* ストローク（SVGで） */}
        <svg
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: strokeOpacity,
          }}
          viewBox="0 0 700 180"
          aria-hidden="true"
        >
          <text
            x="0"
            y="140"
            style={{
              fontFamily: font,
              fontSize: 160,
              fontWeight: 800,
              fill: "none",
              stroke: C.white,
              strokeWidth: 2,
              strokeDasharray: 1000,
              strokeDashoffset: strokeProgress * 10,
            }}
          >
            {text}
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト3: 水平スライス
// ===================
// スライスアイテムコンポーネント
const SliceItem: React.FC<{
  index: number;
  sliceCount: number;
  text: string;
}> = ({ index, sliceCount, text }) => {
  const frame = useCurrentFrame();
  
  const isEven = index % 2 === 0;
  const delay = index * 3;
  
  const slideX = interpolate(frame - delay, [0, 30], [isEven ? -100 : 100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  
  const sliceHeight = 160 / sliceCount;
  const top = index * sliceHeight;
  
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        clipPath: `inset(${top}px 0 ${160 - top - sliceHeight}px 0)`,
        transform: `translateX(${slideX}%)`,
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 160,
          fontWeight: 800,
          color: C.white,
          letterSpacing: -6,
          lineHeight: 1,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Scene3_HorizontalSlices: React.FC = () => {
  const text = "SLICED";
  const sliceCount = 8;
  const sliceIds = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "relative", height: 160 }}>
        {sliceIds.map((id, i) => (
          <SliceItem
            key={id}
            index={i}
            sliceCount={sliceCount}
            text={text}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト4: ブラー→シャープ（方向性ブラー）
// ===================
const Scene4_DirectionalBlur: React.FC = () => {
  const frame = useCurrentFrame();

  // ブラー量
  const blur = interpolate(frame, [0, 35], [30, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // X方向の動き（ブラーと同期）
  const moveX = interpolate(frame, [0, 35], [-80, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 不透明度（ブラー中は少し薄く）
  const opacity = interpolate(frame, [0, 20], [0.3, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 140,
          fontWeight: 700,
          color: C.white,
          letterSpacing: -5,
          filter: `blur(${blur}px)`,
          transform: `translateX(${moveX}px)`,
          opacity,
        }}
      >
        MOTION
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト5: 円形リビール
// ===================
const Scene5_CircleReveal: React.FC = () => {
  const frame = useCurrentFrame();

  // 円の半径
  const radius = interpolate(frame, [0, 45], [0, 150], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 2つ目の円（遅れて、別の位置から）
  const radius2 = interpolate(frame, [20, 65], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 最初の円 - 左上から */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 200,
          fontFamily: font,
          fontSize: 100,
          fontWeight: 700,
          color: C.white,
          letterSpacing: -3,
          clipPath: `circle(${radius}% at 0% 0%)`,
        }}
      >
        CIRCLE
      </div>

      {/* 2つ目の円 - 右下から */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 320,
          fontFamily: font,
          fontSize: 100,
          fontWeight: 700,
          color: C.white,
          letterSpacing: -3,
          clipPath: `circle(${radius2}% at 100% 100%)`,
        }}
      >
        REVEAL
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト6: 垂直分割（上下が別々に動く）
// ===================
const Scene6_VerticalSplit: React.FC = () => {
  const frame = useCurrentFrame();

  // 上半分は上から
  const topY = interpolate(frame, [0, 35], [-100, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 下半分は下から
  const bottomY = interpolate(frame, [8, 43], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  const text = "SPLIT";

  return (
    <AbsoluteFill
      style={{
        background: C.white,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ position: "relative", height: 150 }}>
        {/* 上半分 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "50%",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 150,
              fontWeight: 800,
              color: C.black,
              letterSpacing: -6,
              lineHeight: 1,
              transform: `translateY(${topY}%)`,
            }}
          >
            {text}
          </div>
        </div>

        {/* 下半分 */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "50%",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 150,
              fontWeight: 800,
              color: C.black,
              letterSpacing: -6,
              lineHeight: 1,
              transform: `translateY(${bottomY}%)`,
              marginTop: -75, // 上半分と繋がるように
            }}
          >
            {text}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト7: 文字がバラバラに集まる
// ===================
const ScatterChar: React.FC<{
  char: string;
  index: number;
}> = ({ char, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 各文字のランダムな初期位置（でも決定的）
  const seed = index * 137.5;
  const startX = Math.sin(seed) * 400;
  const startY = Math.cos(seed * 0.7) * 300;
  const startRotation = Math.sin(seed * 1.3) * 180;

  // アニメーション
  const delay = index * 2;
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const x = interpolate(progress, [0, 1], [startX, 0]);
  const y = interpolate(progress, [0, 1], [startY, 0]);
  const rotation = interpolate(progress, [0, 1], [startRotation, 0]);
  const opacity = interpolate(progress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`,
        opacity,
      }}
    >
      {char}
    </span>
  );
};

const Scene7_ScatterGather: React.FC = () => {
  const text = "GATHER";

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 140,
          fontWeight: 800,
          color: C.white,
          letterSpacing: -4,
        }}
      >
        {text.split("").map((char, i) => (
          <ScatterChar key={`scatter-${i}-${char}`} char={char} index={i} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト8: ポリゴンモーフィング
// ===================
const Scene8_PolygonMorph: React.FC = () => {
  const frame = useCurrentFrame();

  // ポリゴンの変形
  const morph = interpolate(frame, [0, 50], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease.smooth,
  });

  // 開始: 細い線
  // 終了: フル表示
  const points = [
    // 開始点
    { x1: 50, y1: 50, x2: 50, y2: 50 },
    { x1: 50, y1: 50, x2: 50, y2: 50 },
    { x1: 50, y1: 50, x2: 50, y2: 50 },
    { x1: 50, y1: 50, x2: 50, y2: 50 },
  ];

  const endPoints = [
    { x1: 0, y1: 0, x2: 100, y2: 0 },
    { x1: 100, y1: 0, x2: 100, y2: 100 },
    { x1: 100, y1: 100, x2: 0, y2: 100 },
    { x1: 0, y1: 100, x2: 0, y2: 0 },
  ];

  const currentPolygon = points.map((p, i) => {
    const end = endPoints[i];
    return `${interpolate(morph, [0, 1], [p.x1, end.x1])}% ${interpolate(morph, [0, 1], [p.y1, end.y1])}%`;
  }).join(", ");

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 130,
          fontWeight: 700,
          color: C.white,
          letterSpacing: -4,
          clipPath: `polygon(${currentPolygon})`,
        }}
      >
        MORPH
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト9: タイプライター（リアル）
// ===================
const Scene9_Typewriter: React.FC = () => {
  const frame = useCurrentFrame();
  const text = "TYPEWRITER";

  // 表示する文字数
  const charCount = Math.floor(
    interpolate(frame, [0, 60], [0, text.length + 1], {
      extrapolateRight: "clamp",
    })
  );

  // カーソルの点滅
  const cursorVisible = Math.floor(frame / 8) % 2 === 0;

  // 表示テキスト
  const displayText = text.slice(0, charCount);

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 100,
          fontWeight: 600,
          color: C.white,
          letterSpacing: -2,
        }}
      >
        {displayText}
        <span
          style={{
            opacity: cursorVisible && charCount <= text.length ? 1 : 0,
            marginLeft: 4,
          }}
        >
          |
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト10: 3D回転（奥から手前へ）
// ===================
const Scene10_3DRotate: React.FC = () => {
  const frame = useCurrentFrame();

  // Y軸回転
  const rotateY = interpolate(frame, [0, 40], [-90, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // Z方向の移動（奥から手前）
  const translateZ = interpolate(frame, [0, 40], [-500, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 不透明度
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
        perspective: 1000,
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 130,
          fontWeight: 700,
          color: C.white,
          letterSpacing: -4,
          transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
          transformStyle: "preserve-3d",
          opacity,
        }}
      >
        DIMENSION
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 芸術的エフェクト11: インクが広がる
// ===================
const Scene11_InkSpread: React.FC = () => {
  const frame = useCurrentFrame();

  // 複数の円が重なって広がる
  const circles = [
    { delay: 0, x: 30, y: 40 },
    { delay: 5, x: 50, y: 60 },
    { delay: 10, x: 70, y: 45 },
    { delay: 15, x: 45, y: 55 },
  ];

  const clipPath = circles
    .map((c) => {
      const r = interpolate(frame - c.delay, [0, 40], [0, 80], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: ease.out,
      });
      return `circle(${r}% at ${c.x}% ${c.y}%)`;
    })
    .join(", ");

  return (
    <AbsoluteFill
      style={{
        background: C.white,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: 140,
          fontWeight: 800,
          color: C.black,
          letterSpacing: -5,
          // 複数の円形マスクを組み合わせ
          clipPath: `polygon(evenodd, ${clipPath.replace(/circle/g, "0 0, 100% 0, 100% 100%, 0 100%), circle")})`,
          // シンプルに最大の円を使う
          WebkitMaskImage: circles
            .map((c) => {
              const r = interpolate(frame - c.delay, [0, 40], [0, 100], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: ease.out,
              });
              return `radial-gradient(circle at ${c.x}% ${c.y}%, black ${r}%, transparent ${r}%)`;
            })
            .join(", "),
          WebkitMaskComposite: "source-over",
        }}
      >
        INK
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン12: グリッチ登場
// ===================
const Scene12_GlitchReveal: React.FC = () => {
  const frame = useCurrentFrame();

  // グリッチの強度（徐々に収まる）
  const glitchIntensity = interpolate(frame, [0, 40], [1, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // ランダムなオフセット（フレームごとに変化）
  const offsetX1 = Math.sin(frame * 0.5) * 20 * glitchIntensity;
  const offsetX2 = Math.cos(frame * 0.7) * 25 * glitchIntensity;
  const offsetY = Math.sin(frame * 0.3) * 10 * glitchIntensity;

  // スライス位置
  const slice1 = 33;
  const slice2 = 66;

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* 上部スライス */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          clipPath: `inset(0 0 ${100 - slice1}% 0)`,
          transform: `translateX(${offsetX1}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: font,
            fontSize: 140,
            fontWeight: 800,
            color: C.white,
            letterSpacing: -5,
          }}
        >
          GLITCH
        </div>
      </div>

      {/* 中央スライス */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          clipPath: `inset(${slice1}% 0 ${100 - slice2}% 0)`,
          transform: `translateX(${offsetX2}px) translateY(${offsetY}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: font,
            fontSize: 140,
            fontWeight: 800,
            color: C.white,
            letterSpacing: -5,
          }}
        >
          GLITCH
        </div>
      </div>

      {/* 下部スライス */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          clipPath: `inset(${slice2}% 0 0 0)`,
          transform: `translateX(${-offsetX1}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: font,
            fontSize: 140,
            fontWeight: 800,
            color: C.white,
            letterSpacing: -5,
          }}
        >
          GLITCH
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// メインコンポジション
// ===================
export const ArtisticMotion: React.FC = () => {
  const sceneDuration = 70; // 各シーン約2.3秒

  const scenes = [
    { id: "diagonal", Component: Scene1_DiagonalWipe },
    { id: "stroke", Component: Scene2_StrokeToFill },
    { id: "slices", Component: Scene3_HorizontalSlices },
    { id: "blur", Component: Scene4_DirectionalBlur },
    { id: "circle", Component: Scene5_CircleReveal },
    { id: "split", Component: Scene6_VerticalSplit },
    { id: "scatter", Component: Scene7_ScatterGather },
    { id: "morph", Component: Scene8_PolygonMorph },
    { id: "typewriter", Component: Scene9_Typewriter },
    { id: "3d", Component: Scene10_3DRotate },
    { id: "ink", Component: Scene11_InkSpread },
    { id: "glitch", Component: Scene12_GlitchReveal },
  ];

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {scenes.map((scene, i) => (
        <Sequence
          key={scene.id}
          from={i * sceneDuration}
          durationInFrames={sceneDuration}
        >
          <scene.Component />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
