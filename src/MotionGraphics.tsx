/**
 * 本物のモーショングラフィックス
 * 
 * CMのプロが作るスタイル：
 * - 1画面1メッセージ
 * - タイポグラフィ中心
 * - 非対称レイアウト
 * - スケールの差
 * - 余白の活用
 * - 視線誘導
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

// フォント
const { fontFamily: interFont } = loadInter();

// ミニマルなカラー
const C = {
  black: "#000000",
  white: "#ffffff",
  gray: "#888888",
};

// カスタムイージング
const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.87, 0, 0.13, 1),
};

// ===================
// シーン1: フルスクリーンタイポ
// ===================
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();

  // "MAKE" のアニメーション
  const makeY = interpolate(frame, [0, 25], [100, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const makeOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // "VIDEOS" のアニメーション（遅れて登場）
  const videosY = interpolate(frame, [8, 33], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const videosOpacity = interpolate(frame, [8, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "WITH CODE" 小さいテキスト
  const codeOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const codeX = interpolate(frame, [30, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 左寄せのテキストブロック */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        {/* MAKE */}
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 180,
              fontWeight: 700,
              color: C.white,
              lineHeight: 0.85,
              letterSpacing: -8,
              transform: `translateY(${makeY}px)`,
              opacity: makeOpacity,
            }}
          >
            MAKE
          </div>
        </div>

        {/* VIDEOS */}
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 180,
              fontWeight: 700,
              color: C.white,
              lineHeight: 0.85,
              letterSpacing: -8,
              transform: `translateY(${videosY}px)`,
              opacity: videosOpacity,
            }}
          >
            VIDEOS
          </div>
        </div>

        {/* WITH CODE - 小さく、グレーで */}
        <div
          style={{
            marginTop: 40,
            fontFamily: interFont,
            fontSize: 18,
            fontWeight: 500,
            color: C.gray,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: codeOpacity,
            transform: `translateX(${codeX}px)`,
          }}
        >
          with code
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン2: 数字の強調
// ===================
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 大きな数字
  const numberScale = spring({
    frame,
    fps,
    delay: 5,
    config: { damping: 15, stiffness: 100 },
  });

  // カウントアップ
  const count = Math.min(
    60,
    Math.round(
      interpolate(frame, [10, 50], [0, 60], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: ease.out,
      })
    )
  );

  // 説明テキスト
  const textOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 縦線
  const lineHeight = interpolate(frame, [15, 45], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 右下に配置（非対称） */}
      <div
        style={{
          position: "absolute",
          right: 160,
          bottom: 180,
          display: "flex",
          alignItems: "flex-end",
          gap: 50,
        }}
      >
        {/* 縦線 */}
        <div
          style={{
            width: 1,
            height: lineHeight,
            background: C.gray,
            marginBottom: 10,
          }}
        />

        {/* テキスト */}
        <div
          style={{
            opacity: textOpacity,
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontFamily: interFont,
              fontSize: 14,
              fontWeight: 500,
              color: C.gray,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            frames per
          </div>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 14,
              fontWeight: 500,
              color: C.gray,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            second
          </div>
        </div>

        {/* 大きな数字 */}
        <div
          style={{
            fontFamily: interFont,
            fontSize: 280,
            fontWeight: 700,
            color: C.white,
            lineHeight: 0.8,
            letterSpacing: -15,
            transform: `scale(${numberScale})`,
          }}
        >
          {count}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン3: 縦書き + 横書きの組み合わせ
// ===================
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();

  // 縦書きテキスト
  const verticalOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const verticalX = interpolate(frame, [0, 25], [-50, 0], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 横書きテキスト（1行目）
  const line1Y = interpolate(frame, [10, 35], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const line1Opacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 横書きテキスト（2行目）
  const line2Y = interpolate(frame, [18, 43], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const line2Opacity = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 横書きテキスト（3行目）
  const line3Y = interpolate(frame, [26, 51], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const line3Opacity = interpolate(frame, [26, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 縦書きテキスト - 左端 */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: "50%",
          transform: `translateY(-50%) translateX(${verticalX}px)`,
          opacity: verticalOpacity,
          writingMode: "vertical-rl",
          fontFamily: interFont,
          fontSize: 12,
          fontWeight: 500,
          color: C.gray,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        built for developers
      </div>

      {/* 横書きテキスト - 中央やや右 */}
      <div
        style={{
          position: "absolute",
          left: 200,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        {/* React */}
        <div style={{ overflow: "hidden", marginBottom: -20 }}>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 140,
              fontWeight: 700,
              color: C.white,
              lineHeight: 1,
              letterSpacing: -6,
              transform: `translateY(${line1Y}px)`,
              opacity: line1Opacity,
            }}
          >
            React.
          </div>
        </div>

        {/* TypeScript */}
        <div style={{ overflow: "hidden", marginBottom: -20 }}>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 140,
              fontWeight: 700,
              color: C.white,
              lineHeight: 1,
              letterSpacing: -6,
              transform: `translateY(${line2Y}px)`,
              opacity: line2Opacity,
            }}
          >
            TypeScript.
          </div>
        </div>

        {/* Video */}
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              fontFamily: interFont,
              fontSize: 140,
              fontWeight: 700,
              color: C.white,
              lineHeight: 1,
              letterSpacing: -6,
              transform: `translateY(${line3Y}px)`,
              opacity: line3Opacity,
            }}
          >
            Video.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン4: スケールの差を活かす
// ===================
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 大きな "R"
  const rScale = spring({
    frame,
    fps,
    delay: 0,
    config: { damping: 18, stiffness: 80 },
  });

  // emotion テキスト
  const emotionX = interpolate(frame, [15, 45], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const emotionOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 下の説明
  const descOpacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: C.white }}>
      {/* 超大きな R - 画面からはみ出す */}
      <div
        style={{
          position: "absolute",
          left: -80,
          top: "50%",
          transform: `translateY(-50%) scale(${rScale})`,
          fontFamily: interFont,
          fontSize: 600,
          fontWeight: 800,
          color: C.black,
          lineHeight: 0.8,
          letterSpacing: -30,
        }}
      >
        R
      </div>

      {/* emotion テキスト */}
      <div
        style={{
          position: "absolute",
          left: 340,
          top: "50%",
          transform: `translateY(-50%) translateX(${emotionX}px)`,
          opacity: emotionOpacity,
        }}
      >
        <div
          style={{
            fontFamily: interFont,
            fontSize: 100,
            fontWeight: 700,
            color: C.black,
            lineHeight: 0.9,
            letterSpacing: -4,
          }}
        >
          emotion
        </div>
      </div>

      {/* 右下の説明 */}
      <div
        style={{
          position: "absolute",
          right: 120,
          bottom: 100,
          opacity: descOpacity,
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontFamily: interFont,
            fontSize: 13,
            fontWeight: 500,
            color: C.gray,
            letterSpacing: 1,
          }}
        >
          Programmatic video creation
        </div>
        <div
          style={{
            fontFamily: interFont,
            fontSize: 13,
            fontWeight: 500,
            color: C.gray,
            letterSpacing: 1,
            marginTop: 4,
          }}
        >
          powered by React
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// シーン5: 画面分割
// ===================
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();

  // 左側のスライド
  const leftX = interpolate(frame, [0, 30], [-100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 右側のスライド
  const rightX = interpolate(frame, [5, 35], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  // 中央の線
  const lineScale = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* 左半分 - 黒背景に白文字 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "50%",
          height: "100%",
          background: C.black,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingRight: 80,
          transform: `translateX(${leftX}%)`,
        }}
      >
        <div
          style={{
            fontFamily: interFont,
            fontSize: 72,
            fontWeight: 700,
            color: C.white,
            textAlign: "right",
            lineHeight: 1.1,
          }}
        >
          Write
          <br />
          once.
        </div>
      </div>

      {/* 右半分 - 白背景に黒文字 */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "50%",
          height: "100%",
          background: C.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingLeft: 80,
          transform: `translateX(${rightX}%)`,
        }}
      >
        <div
          style={{
            fontFamily: interFont,
            fontSize: 72,
            fontWeight: 700,
            color: C.black,
            textAlign: "left",
            lineHeight: 1.1,
          }}
        >
          Render
          <br />
          anywhere.
        </div>
      </div>

      {/* 中央の縦線 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 2,
          height: 200,
          background: C.gray,
          transform: `translate(-50%, -50%) scaleY(${lineScale})`,
        }}
      />
    </AbsoluteFill>
  );
};

// ===================
// シーン6: ミニマルなエンディング
// ===================
const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ロゴ
  const logoScale = spring({
    frame,
    fps,
    delay: 5,
    config: { damping: 20, stiffness: 100 },
  });

  // URL
  const urlOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // フェードアウト
  const fadeOut = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      <div style={{ textAlign: "center" }}>
        {/* ロゴ */}
        <div
          style={{
            fontFamily: interFont,
            fontSize: 48,
            fontWeight: 600,
            color: C.white,
            letterSpacing: -1,
            transform: `scale(${logoScale})`,
          }}
        >
          Remotion
        </div>

        {/* URL */}
        <div
          style={{
            fontFamily: interFont,
            fontSize: 14,
            fontWeight: 500,
            color: C.gray,
            letterSpacing: 2,
            marginTop: 20,
            opacity: urlOpacity,
          }}
        >
          remotion.dev
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// トランジション：カット（一瞬で切り替わる）
// ===================
// プロのCMはフェードより「カット」が多い

// ===================
// メインコンポジション
// ===================
export const MotionGraphics: React.FC = () => {
  // シーンごとの尺（ゆとりを持つ）
  const s1 = 70;  // MAKE VIDEOS
  const s2 = 80;  // 60 FPS
  const s3 = 85;  // React. TypeScript. Video.
  const s4 = 80;  // Remotion（大きなR）
  const s5 = 75;  // 画面分割
  const s6 = 90;  // エンディング

  return (
    <AbsoluteFill style={{ background: C.black }}>
      <Sequence from={0} durationInFrames={s1}>
        <Scene1 />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2}>
        <Scene2 />
      </Sequence>

      <Sequence from={s1 + s2} durationInFrames={s3}>
        <Scene3 />
      </Sequence>

      <Sequence from={s1 + s2 + s3} durationInFrames={s4}>
        <Scene4 />
      </Sequence>

      <Sequence from={s1 + s2 + s3 + s4} durationInFrames={s5}>
        <Scene5 />
      </Sequence>

      <Sequence from={s1 + s2 + s3 + s4 + s5} durationInFrames={s6}>
        <Scene6 />
      </Sequence>
    </AbsoluteFill>
  );
};
