/**
 * Demo Animations - システムデモ/スクリーン操作系テンプレート
 *
 * プロダクトデモ、SaaS紹介、チュートリアル動画向け
 */

import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

const { fontFamily: font } = loadInter();

// ===================
// カラー定義
// ===================
const C = {
  black: "#0a0a0a",
  white: "#fafafa",
  gray: {
    100: "#f4f4f5",
    200: "#e4e4e7",
    300: "#d4d4d8",
    400: "#a1a1aa",
    500: "#71717a",
    600: "#52525b",
    700: "#3f3f46",
    800: "#27272a",
    900: "#18181b",
    950: "#0c0c0d",
  },
  accent: "#6366f1",
  secondary: "#ec4899",
  tertiary: "#14b8a6",
  success: "#22c55e",
};

const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
};

const lerp = (
  frame: number,
  range: [number, number],
  output: [number, number],
  easing?: (t: number) => number
) =>
  interpolate(frame, range, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// ===================
// 共通コンポーネント：マウスカーソル
// ===================
const Cursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
  style?: React.CSSProperties;
}> = ({ x, y, clicking = false, style }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      pointerEvents: "none",
      zIndex: 1000,
      ...style,
    }}
  >
    {/* カーソル本体 */}
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{
        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
        transform: clicking ? "scale(0.9)" : "scale(1)",
        transition: "transform 0.1s",
      }}
    >
      <path
        d="M5 3L19 12L12 13L9 20L5 3Z"
        fill={C.white}
        stroke={C.black}
        strokeWidth="1.5"
      />
    </svg>
    {/* クリックリップル */}
    {clicking && (
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: `2px solid ${C.accent}`,
          transform: "translate(-8px, -8px)",
          animation: "ripple 0.4s ease-out",
        }}
      />
    )}
  </div>
);

// ===================
// 共通コンポーネント：クリックエフェクト
// ===================
const ClickRipple: React.FC<{
  x: number;
  y: number;
  progress: number;
  color?: string;
}> = ({ x, y, progress, color = C.accent }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 60 * progress,
      height: 60 * progress,
      borderRadius: "50%",
      border: `2px solid ${color}`,
      transform: "translate(-50%, -50%)",
      opacity: 1 - progress,
      pointerEvents: "none",
    }}
  />
);

// ===================
// 共通コンポーネント：ハイライトボックス
// ===================
const Highlight: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  progress: number;
  label?: string;
}> = ({ x, y, width, height, progress, label }) => (
  <div
    style={{
      position: "absolute",
      left: x - 8,
      top: y - 8,
      width: width + 16,
      height: height + 16,
      border: `3px solid ${C.accent}`,
      borderRadius: 8,
      opacity: progress,
      transform: `scale(${0.95 + progress * 0.05})`,
      boxShadow: `0 0 0 4px ${C.accent}20`,
      pointerEvents: "none",
    }}
  >
    {label && (
      <div
        style={{
          position: "absolute",
          left: 0,
          top: -35,
          fontFamily: font,
          fontSize: 14,
          fontWeight: 600,
          color: C.accent,
          background: C.gray[950],
          padding: "4px 12px",
          borderRadius: 4,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    )}
  </div>
);

// ===================
// 1. マウスカーソル移動 + クリック
// ===================
export const Demo_CursorClick: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  // カーソルパス
  const cursorX = lerp(frame, [startDelay, startDelay + 40], [200, 640], EASE.smooth);
  const cursorY = lerp(frame, [startDelay, startDelay + 40], [400, 300], EASE.smooth);

  // クリックタイミング
  const clickFrame = startDelay + 50;
  const isClicking = frame >= clickFrame && frame < clickFrame + 10;
  const clickProgress = lerp(frame, [clickFrame, clickFrame + 20], [0, 1]);

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* ダミーUI */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 80,
          right: 100,
        }}
      >
        {/* ヘッダー */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 20,
              fontWeight: 700,
              color: C.white,
            }}
          >
            Dashboard
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {["Home", "Products", "Settings"].map((item) => (
              <div
                key={`nav-${item}`}
                style={{
                  fontFamily: font,
                  fontSize: 14,
                  color: C.gray[400],
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* ボタンエリア */}
        <div style={{ display: "flex", gap: 20 }}>
          <button
            type="button"
            style={{
              fontFamily: font,
              fontSize: 14,
              fontWeight: 600,
              color: C.white,
              background: isClicking ? C.secondary : C.accent,
              border: "none",
              borderRadius: 8,
              padding: "12px 24px",
              transform: isClicking ? "scale(0.95)" : "scale(1)",
            }}
          >
            Create New
          </button>
          <button
            type="button"
            style={{
              fontFamily: font,
              fontSize: 14,
              color: C.gray[400],
              background: C.gray[800],
              border: "none",
              borderRadius: 8,
              padding: "12px 24px",
            }}
          >
            Import
          </button>
        </div>
      </div>

      {/* クリックリップル */}
      {frame >= clickFrame && (
        <ClickRipple x={640} y={300} progress={clickProgress} />
      )}

      {/* カーソル */}
      <Cursor x={cursorX} y={cursorY} clicking={isClicking} />

      {/* 説明ラベル */}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 60,
          fontFamily: font,
          fontSize: 12,
          color: C.gray[600],
          letterSpacing: 2,
        }}
      >
        CURSOR CLICK INTERACTION
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 2. 画面スクロールデモ
// ===================
export const Demo_Scroll: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  // スクロール量
  const scrollY = lerp(frame, [startDelay + 20, startDelay + 80], [0, 400], EASE.smooth);

  // ダミーコンテンツ
  const items = Array.from({ length: 8 }, (_, i) => ({
    id: `item-${i}`,
    title: `Section ${i + 1}`,
    height: 120 + (i % 3) * 40,
  }));

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* ブラウザフレーム */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 60,
          right: 100,
          bottom: 60,
          background: C.gray[900],
          borderRadius: 12,
          overflow: "hidden",
          border: `1px solid ${C.gray[800]}`,
        }}
      >
        {/* ブラウザヘッダー */}
        <div
          style={{
            height: 40,
            background: C.gray[800],
            display: "flex",
            alignItems: "center",
            padding: "0 15px",
            gap: 8,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
          <div
            style={{
              flex: 1,
              marginLeft: 20,
              height: 24,
              background: C.gray[700],
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
            }}
          >
            <span style={{ fontFamily: font, fontSize: 12, color: C.gray[400] }}>
              app.example.com
            </span>
          </div>
        </div>

        {/* コンテンツエリア */}
        <div
          style={{
            height: "calc(100% - 40px)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              transform: `translateY(-${scrollY}px)`,
              padding: 30,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  height: item.height,
                  background: C.gray[800],
                  borderRadius: 8,
                  padding: 20,
                }}
              >
                <div
                  style={{
                    fontFamily: font,
                    fontSize: 16,
                    fontWeight: 600,
                    color: C.white,
                    marginBottom: 10,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    width: "60%",
                    height: 12,
                    background: C.gray[700],
                    borderRadius: 4,
                  }}
                />
              </div>
            ))}
          </div>

          {/* スクロールバー */}
          <div
            style={{
              position: "absolute",
              right: 4,
              top: 4,
              width: 6,
              height: "calc(100% - 8px)",
              background: C.gray[800],
              borderRadius: 3,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 80,
                background: C.gray[600],
                borderRadius: 3,
                transform: `translateY(${scrollY * 0.3}px)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* スクロールインジケーター */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 11,
            color: C.gray[500],
            letterSpacing: 1,
            writingMode: "vertical-rl",
          }}
        >
          SCROLL
        </div>
        <svg width="20" height="30" viewBox="0 0 20 30" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="18" height="28" rx="9" stroke={C.gray[600]} strokeWidth="2" />
          <circle
            cx="10"
            cy={8 + lerp(frame, [startDelay + 20, startDelay + 80], [0, 12])}
            r="3"
            fill={C.accent}
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 3. ズームイン/フォーカスデモ
// ===================
export const Demo_ZoomFocus: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ズームアニメーション
  const zoomProgress = spring({
    frame: frame - startDelay - 20,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const scale = 1 + zoomProgress * 0.8;
  const translateX = -200 * zoomProgress;
  const translateY = -100 * zoomProgress;

  // ハイライト
  const highlightProgress = lerp(frame, [startDelay + 40, startDelay + 55], [0, 1], EASE.out);

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* 画面コンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 80,
          right: 100,
          bottom: 80,
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          transformOrigin: "center center",
        }}
      >
        {/* ダミーダッシュボード */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "200px 1fr",
            gap: 20,
            height: "100%",
          }}
        >
          {/* サイドバー */}
          <div
            style={{
              background: C.gray[900],
              borderRadius: 8,
              padding: 20,
            }}
          >
            <div
              style={{
                fontFamily: font,
                fontSize: 14,
                fontWeight: 600,
                color: C.white,
                marginBottom: 20,
              }}
            >
              Menu
            </div>
            {["Dashboard", "Analytics", "Users", "Settings"].map((item, i) => (
              <div
                key={`menu-${item}`}
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  color: i === 1 ? C.accent : C.gray[500],
                  padding: "10px 0",
                  borderLeft: i === 1 ? `2px solid ${C.accent}` : "2px solid transparent",
                  paddingLeft: 12,
                }}
              >
                {item}
              </div>
            ))}
          </div>

          {/* メインコンテンツ */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* ターゲットエリア（ズームフォーカス対象） */}
            <div
              style={{
                background: C.gray[900],
                borderRadius: 8,
                padding: 25,
                position: "relative",
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontSize: 16,
                  fontWeight: 600,
                  color: C.white,
                  marginBottom: 15,
                }}
              >
                Key Metrics
              </div>
              <div style={{ display: "flex", gap: 30 }}>
                <div>
                  <div style={{ fontFamily: font, fontSize: 32, fontWeight: 700, color: C.accent }}>
                    2,847
                  </div>
                  <div style={{ fontFamily: font, fontSize: 12, color: C.gray[500] }}>
                    Active Users
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: font, fontSize: 32, fontWeight: 700, color: C.success }}>
                    +12.5%
                  </div>
                  <div style={{ fontFamily: font, fontSize: 12, color: C.gray[500] }}>
                    Growth Rate
                  </div>
                </div>
              </div>
            </div>

            {/* その他のカード */}
            <div style={{ display: "flex", gap: 20, flex: 1 }}>
              <div style={{ flex: 1, background: C.gray[900], borderRadius: 8 }} />
              <div style={{ flex: 1, background: C.gray[900], borderRadius: 8 }} />
            </div>
          </div>
        </div>
      </div>

      {/* ハイライト（ズーム後に表示） */}
      {zoomProgress > 0.8 && (
        <Highlight
          x={350}
          y={190}
          width={180}
          height={70}
          progress={highlightProgress}
          label="Key Metric"
        />
      )}

      {/* ズームインジケーター */}
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 40,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: font,
          fontSize: 12,
          color: C.gray[500],
          opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
        }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6" stroke={C.gray[500]} strokeWidth="2" />
          <path d="M13 13L18 18" stroke={C.gray[500]} strokeWidth="2" strokeLinecap="round" />
          <path d="M5 8H11M8 5V11" stroke={C.gray[500]} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        ZOOM: {Math.round(scale * 100)}%
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 4. テキスト入力デモ
// ===================
export const Demo_TextInput: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  // タイピングアニメーション
  const text1 = "hello@example.com";
  const text2 = "Welcome to our platform";

  const typing1Start = startDelay + 20;
  const typing1Chars = Math.floor(lerp(frame, [typing1Start, typing1Start + 50], [0, text1.length]));

  const typing2Start = startDelay + 90;
  const typing2Chars = Math.floor(lerp(frame, [typing2Start, typing2Start + 70], [0, text2.length]));

  // カーソル点滅
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  // 入力フィールドフォーカス
  const field1Focused = frame >= typing1Start && frame < typing2Start;
  const field2Focused = frame >= typing2Start;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* フォームコンテナ */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 450,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 700,
            color: C.white,
            marginBottom: 30,
          }}
        >
          Create Account
        </div>

        {/* Email入力フィールド */}
        <div style={{ marginBottom: 25 }}>
          <div
            style={{
              fontFamily: font,
              fontSize: 13,
              color: C.gray[400],
              marginBottom: 8,
            }}
          >
            Email Address
          </div>
          <div
            style={{
              background: C.gray[900],
              border: `2px solid ${field1Focused ? C.accent : C.gray[700]}`,
              borderRadius: 8,
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: font, fontSize: 15, color: C.white }}>
              {text1.slice(0, typing1Chars)}
            </span>
            {field1Focused && cursorVisible && (
              <span style={{ width: 2, height: 18, background: C.accent, marginLeft: 1 }} />
            )}
          </div>
        </div>

        {/* メッセージ入力フィールド */}
        <div style={{ marginBottom: 25 }}>
          <div
            style={{
              fontFamily: font,
              fontSize: 13,
              color: C.gray[400],
              marginBottom: 8,
            }}
          >
            Welcome Message
          </div>
          <div
            style={{
              background: C.gray[900],
              border: `2px solid ${field2Focused ? C.accent : C.gray[700]}`,
              borderRadius: 8,
              padding: "14px 16px",
              minHeight: 80,
            }}
          >
            <span style={{ fontFamily: font, fontSize: 15, color: C.white }}>
              {text2.slice(0, typing2Chars)}
            </span>
            {field2Focused && cursorVisible && (
              <span
                style={{
                  display: "inline-block",
                  width: 2,
                  height: 18,
                  background: C.accent,
                  marginLeft: 1,
                  verticalAlign: "middle",
                }}
              />
            )}
          </div>
        </div>

        {/* 送信ボタン */}
        <button
          type="button"
          style={{
            width: "100%",
            fontFamily: font,
            fontSize: 15,
            fontWeight: 600,
            color: C.white,
            background: C.accent,
            border: "none",
            borderRadius: 8,
            padding: "14px 0",
            opacity: typing2Chars === text2.length ? 1 : 0.5,
          }}
        >
          Continue
        </button>
      </div>

      {/* キーボードインジケーター */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 60,
          display: "flex",
          gap: 6,
        }}
      >
        {["⌘", "⇧", "A"].map((key, i) => (
          <div
            key={`key-${key}`}
            style={{
              width: 32,
              height: 32,
              background: C.gray[800],
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: font,
              fontSize: 14,
              color: C.gray[400],
              opacity: lerp(frame, [startDelay + i * 5, startDelay + 15 + i * 5], [0, 1]),
            }}
          >
            {key}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 5. ドラッグ&ドロップデモ
// ===================
export const Demo_DragDrop: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  // ドラッグアニメーション
  const dragStart = startDelay + 20;
  const dragEnd = startDelay + 70;
  const dropFrame = startDelay + 75;

  const isDragging = frame >= dragStart && frame < dropFrame;
  const isDropped = frame >= dropFrame;

  // アイテム位置
  const itemX = lerp(frame, [dragStart, dragEnd], [150, 700], EASE.smooth);
  const itemY = lerp(frame, [dragStart, dragEnd], [200, 350], EASE.smooth);

  // カーソル位置
  const cursorX = lerp(frame, [startDelay, dragStart], [300, 150], EASE.smooth);
  const cursorY = lerp(frame, [startDelay, dragStart], [400, 200], EASE.smooth);

  const dragCursorX = lerp(frame, [dragStart, dragEnd], [170, 720], EASE.smooth);
  const dragCursorY = lerp(frame, [dragStart, dragEnd], [220, 370], EASE.smooth);

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* ソースエリア */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 150,
          width: 200,
          padding: 20,
          background: C.gray[900],
          borderRadius: 12,
          border: `2px dashed ${C.gray[700]}`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 12,
            color: C.gray[500],
            marginBottom: 15,
            letterSpacing: 1,
          }}
        >
          SOURCE
        </div>

        {/* ドラッグ対象アイテム（ドラッグ前） */}
        {!isDragging && !isDropped && (
          <div
            style={{
              background: C.accent,
              borderRadius: 8,
              padding: "12px 16px",
              fontFamily: font,
              fontSize: 14,
              fontWeight: 500,
              color: C.white,
            }}
          >
            Drag me
          </div>
        )}

        {/* プレースホルダー */}
        {(isDragging || isDropped) && (
          <div
            style={{
              border: `2px dashed ${C.gray[600]}`,
              borderRadius: 8,
              padding: "12px 16px",
              fontFamily: font,
              fontSize: 14,
              color: C.gray[600],
            }}
          >
            Empty
          </div>
        )}
      </div>

      {/* ターゲットエリア */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 150,
          width: 300,
          padding: 20,
          background: isDropped ? `${C.success}10` : C.gray[900],
          borderRadius: 12,
          border: `2px dashed ${isDragging ? C.accent : isDropped ? C.success : C.gray[700]}`,
          transition: "border-color 0.2s, background 0.2s",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 12,
            color: isDropped ? C.success : C.gray[500],
            marginBottom: 15,
            letterSpacing: 1,
          }}
        >
          {isDropped ? "DROPPED!" : "DROP HERE"}
        </div>

        {/* ドロップされたアイテム */}
        {isDropped && (
          <div
            style={{
              background: C.accent,
              borderRadius: 8,
              padding: "12px 16px",
              fontFamily: font,
              fontSize: 14,
              fontWeight: 500,
              color: C.white,
            }}
          >
            Drag me
          </div>
        )}

        {!isDropped && (
          <div
            style={{
              height: 44,
              border: `2px dashed ${C.gray[700]}`,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: font, fontSize: 13, color: C.gray[600] }}>
              Drop zone
            </span>
          </div>
        )}
      </div>

      {/* ドラッグ中のアイテム */}
      {isDragging && (
        <div
          style={{
            position: "absolute",
            left: itemX,
            top: itemY,
            background: C.accent,
            borderRadius: 8,
            padding: "12px 16px",
            fontFamily: font,
            fontSize: 14,
            fontWeight: 500,
            color: C.white,
            boxShadow: `0 10px 40px ${C.accent}40`,
            transform: "rotate(-3deg) scale(1.05)",
            opacity: 0.95,
          }}
        >
          Drag me
        </div>
      )}

      {/* カーソル */}
      <Cursor
        x={isDragging ? dragCursorX : cursorX}
        y={isDragging ? dragCursorY : cursorY}
        clicking={isDragging}
      />

      {/* 矢印ガイド */}
      <svg
        style={{
          position: "absolute",
          left: 350,
          top: 280,
          opacity: lerp(frame, [startDelay, startDelay + 15], [0, 0.5]),
        }}
        width="200"
        height="60"
        viewBox="0 0 200 60"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 30 H170 L155 15 M170 30 L155 45"
          stroke={C.gray[600]}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 4"
        />
      </svg>
    </AbsoluteFill>
  );
};

// ===================
// 6. ツールチップ/ポップオーバーデモ
// ===================
export const Demo_Tooltip: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // カーソル移動
  const hoverStart = startDelay + 30;
  const cursorX = lerp(frame, [startDelay, hoverStart], [300, 640], EASE.smooth);
  const cursorY = lerp(frame, [startDelay, hoverStart], [400, 280], EASE.smooth);

  // ツールチップ表示
  const tooltipProgress = spring({
    frame: frame - hoverStart - 5,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const isHovering = frame >= hoverStart;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* UIコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 150,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 20,
            fontWeight: 600,
            color: C.white,
            marginBottom: 30,
          }}
        >
          User Profile
        </div>

        {/* ステータスバッジ（ツールチップ対象） */}
        <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: C.gray[800],
            }}
          />
          <div>
            <div style={{ fontFamily: font, fontSize: 16, color: C.white }}>
              John Doe
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 5 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 12px",
                  background: `${C.success}20`,
                  borderRadius: 20,
                  border: isHovering ? `1px solid ${C.success}` : "1px solid transparent",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: C.success,
                  }}
                />
                <span style={{ fontFamily: font, fontSize: 12, color: C.success }}>
                  Active
                </span>

                {/* ツールチップ */}
                {isHovering && (
                  <div
                    style={{
                      position: "absolute",
                      left: "50%",
                      bottom: "100%",
                      transform: `translateX(-50%) translateY(-8px) scale(${tooltipProgress})`,
                      background: C.gray[800],
                      borderRadius: 8,
                      padding: "10px 14px",
                      whiteSpace: "nowrap",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                      opacity: tooltipProgress,
                      transformOrigin: "bottom center",
                    }}
                  >
                    <div style={{ fontFamily: font, fontSize: 13, color: C.white }}>
                      Online since 2:30 PM
                    </div>
                    <div style={{ fontFamily: font, fontSize: 11, color: C.gray[400], marginTop: 4 }}>
                      Last activity: 5 min ago
                    </div>
                    {/* 矢印 */}
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        bottom: -6,
                        transform: "translateX(-50%) rotate(45deg)",
                        width: 12,
                        height: 12,
                        background: C.gray[800],
                      }}
                    />
                  </div>
                )}
              </div>
              <span style={{ fontFamily: font, fontSize: 13, color: C.gray[500] }}>
                Premium Member
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* カーソル */}
      <Cursor x={cursorX} y={cursorY} />

      {/* 説明 */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 80,
          textAlign: "right",
          opacity: lerp(frame, [hoverStart + 10, hoverStart + 25], [0, 1]),
        }}
      >
        <div style={{ fontFamily: font, fontSize: 11, color: C.gray[600], letterSpacing: 2 }}>
          TOOLTIP ON HOVER
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 7. 画面遷移デモ
// ===================
export const Demo_PageTransition: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 遷移タイミング
  const transitionStart = startDelay + 40;
  const transitionProgress = spring({
    frame: frame - transitionStart,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const page1Opacity = 1 - transitionProgress;
  const page2Opacity = transitionProgress;
  const slideX = transitionProgress * 100;

  return (
    <AbsoluteFill style={{ background: C.gray[950], overflow: "hidden" }}>
      {/* ページ1 */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 80,
          right: 100,
          bottom: 80,
          opacity: page1Opacity,
          transform: `translateX(-${slideX}px)`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 28,
            fontWeight: 700,
            color: C.white,
            marginBottom: 20,
          }}
        >
          Products
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {["Product A", "Product B", "Product C"].map((name) => (
            <div
              key={`product-${name}`}
              style={{
                background: C.gray[900],
                borderRadius: 12,
                padding: 20,
                height: 150,
              }}
            >
              <div style={{ fontFamily: font, fontSize: 16, color: C.white }}>{name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ページ2 */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 80,
          right: 100,
          bottom: 80,
          opacity: page2Opacity,
          transform: `translateX(${100 - slideX}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 15, marginBottom: 20 }}>
          <div
            style={{
              fontFamily: font,
              fontSize: 14,
              color: C.gray[500],
            }}
          >
            ← Back
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 28,
              fontWeight: 700,
              color: C.white,
            }}
          >
            Product A
          </div>
        </div>
        <div
          style={{
            background: C.gray[900],
            borderRadius: 12,
            padding: 30,
          }}
        >
          <div style={{ fontFamily: font, fontSize: 18, fontWeight: 600, color: C.white, marginBottom: 15 }}>
            Product Details
          </div>
          <div style={{ fontFamily: font, fontSize: 14, color: C.gray[400], lineHeight: 1.7 }}>
            Detailed information about Product A would appear here. This demonstrates a smooth page transition animation.
          </div>
        </div>
      </div>

      {/* クリックターゲット */}
      {frame < transitionStart && (
        <>
          <Highlight
            x={200}
            y={260}
            width={280}
            height={120}
            progress={lerp(frame, [startDelay + 20, startDelay + 35], [0, 1])}
            label="Click to view"
          />
          <Cursor
            x={lerp(frame, [startDelay, startDelay + 35], [400, 340], EASE.smooth)}
            y={lerp(frame, [startDelay, startDelay + 35], [500, 320], EASE.smooth)}
            clicking={frame >= transitionStart - 5 && frame < transitionStart}
          />
        </>
      )}

      {/* 遷移インジケーター */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 30,
            height: 4,
            borderRadius: 2,
            background: transitionProgress < 0.5 ? C.accent : C.gray[700],
          }}
        />
        <div
          style={{
            width: 30,
            height: 4,
            borderRadius: 2,
            background: transitionProgress >= 0.5 ? C.accent : C.gray[700],
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 8. メニュー展開デモ
// ===================
export const Demo_MenuExpand: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // メニュー開閉
  const menuOpenFrame = startDelay + 30;
  const isMenuOpen = frame >= menuOpenFrame;

  const menuProgress = spring({
    frame: frame - menuOpenFrame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const menuItems = [
    { label: "Profile", shortcut: "⌘P" },
    { label: "Settings", shortcut: "⌘," },
    { label: "Help", shortcut: "⌘?" },
    { label: "Logout", shortcut: "⌘Q" },
  ];

  // カーソル
  const cursorX = lerp(frame, [startDelay, menuOpenFrame - 5], [400, 1100], EASE.smooth);
  const cursorY = lerp(frame, [startDelay, menuOpenFrame - 5], [400, 75], EASE.smooth);

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* ヘッダーバー */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          height: 60,
          background: C.gray[900],
          borderBottom: `1px solid ${C.gray[800]}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
        }}
      >
        <div style={{ fontFamily: font, fontSize: 16, fontWeight: 600, color: C.white }}>
          Application
        </div>

        {/* ユーザーメニュートリガー */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 12px",
            borderRadius: 8,
            background: isMenuOpen ? C.gray[800] : "transparent",
            cursor: "pointer",
            position: "relative",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: C.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: font,
              fontSize: 14,
              fontWeight: 600,
              color: C.white,
            }}
          >
            J
          </div>
          <span style={{ fontFamily: font, fontSize: 14, color: C.white }}>John</span>
          <span
            style={{
              color: C.gray[500],
              transform: `rotate(${isMenuOpen ? 180 : 0}deg)`,
              transition: "transform 0.2s",
            }}
          >
            ▼
          </span>

          {/* ドロップダウンメニュー */}
          {isMenuOpen && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                marginTop: 8,
                width: 220,
                background: C.gray[900],
                borderRadius: 12,
                border: `1px solid ${C.gray[700]}`,
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
                transform: `scale(${menuProgress}) translateY(${(1 - menuProgress) * -10}px)`,
                opacity: menuProgress,
                transformOrigin: "top right",
              }}
            >
              {menuItems.map((item, i) => {
                const itemProgress = spring({
                  frame: frame - menuOpenFrame - i * 3,
                  fps,
                  config: { damping: 15, stiffness: 200 },
                });

                return (
                  <div
                    key={`menu-item-${item.label}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      borderBottom: i < menuItems.length - 1 ? `1px solid ${C.gray[800]}` : "none",
                      transform: `translateX(${(1 - itemProgress) * 20}px)`,
                      opacity: itemProgress,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: font,
                        fontSize: 14,
                        color: item.label === "Logout" ? C.secondary : C.white,
                      }}
                    >
                      {item.label}
                    </span>
                    <span style={{ fontFamily: font, fontSize: 12, color: C.gray[500] }}>
                      {item.shortcut}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* メインコンテンツ（ブラー効果） */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 100,
          right: 60,
          filter: isMenuOpen ? "blur(2px)" : "none",
          opacity: isMenuOpen ? 0.5 : 1,
          transition: "filter 0.3s, opacity 0.3s",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 600,
            color: C.white,
            marginBottom: 20,
          }}
        >
          Dashboard
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1, height: 200, background: C.gray[900], borderRadius: 12 }} />
          <div style={{ flex: 1, height: 200, background: C.gray[900], borderRadius: 12 }} />
        </div>
      </div>

      {/* カーソル */}
      <Cursor
        x={cursorX}
        y={cursorY}
        clicking={frame >= menuOpenFrame - 3 && frame < menuOpenFrame + 2}
      />
    </AbsoluteFill>
  );
};

// ===================
// 9. モーダル表示デモ
// ===================
export const Demo_Modal: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // モーダル開閉
  const modalOpenFrame = startDelay + 35;
  const modalCloseFrame = startDelay + 100;
  const isModalOpen = frame >= modalOpenFrame && frame < modalCloseFrame;

  const modalProgress = spring({
    frame: isModalOpen ? frame - modalOpenFrame : modalCloseFrame - frame + 5,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const backdropOpacity = isModalOpen
    ? lerp(frame, [modalOpenFrame, modalOpenFrame + 15], [0, 0.7])
    : lerp(frame, [modalCloseFrame, modalCloseFrame + 10], [0.7, 0]);

  // カーソル
  const cursorX = lerp(frame, [startDelay, modalOpenFrame - 5], [300, 200], EASE.smooth);
  const cursorY = lerp(frame, [startDelay, modalOpenFrame - 5], [400, 160], EASE.smooth);

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* 背景コンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 80,
          right: 60,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 600,
            color: C.white,
            marginBottom: 30,
          }}
        >
          Settings
        </div>

        {/* トリガーボタン */}
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 14,
            fontWeight: 500,
            color: C.white,
            background: C.accent,
            border: "none",
            borderRadius: 8,
            padding: "12px 24px",
            cursor: "pointer",
          }}
        >
          Delete Account
        </button>
      </div>

      {/* バックドロップ */}
      <AbsoluteFill
        style={{
          background: C.black,
          opacity: backdropOpacity,
        }}
      />

      {/* モーダル */}
      {(isModalOpen || frame < modalCloseFrame + 15) && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${modalProgress})`,
            width: 450,
            background: C.gray[900],
            borderRadius: 16,
            padding: 30,
            opacity: modalProgress,
          }}
        >
          {/* 閉じるボタン */}
          <button
            type="button"
            style={{
              position: "absolute",
              right: 15,
              top: 15,
              width: 30,
              height: 30,
              background: "none",
              border: "none",
              color: C.gray[500],
              fontSize: 20,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>

          {/* 警告アイコン */}
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: `${C.secondary}20`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke={C.secondary}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div
            style={{
              fontFamily: font,
              fontSize: 20,
              fontWeight: 600,
              color: C.white,
              marginBottom: 10,
            }}
          >
            Delete Account?
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 14,
              color: C.gray[400],
              marginBottom: 25,
              lineHeight: 1.6,
            }}
          >
            This action cannot be undone. All your data will be permanently removed from our servers.
          </div>

          {/* ボタン */}
          <div style={{ display: "flex", gap: 12 }}>
            <button
              type="button"
              style={{
                flex: 1,
                fontFamily: font,
                fontSize: 14,
                fontWeight: 500,
                color: C.white,
                background: C.gray[800],
                border: "none",
                borderRadius: 8,
                padding: "12px 0",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              style={{
                flex: 1,
                fontFamily: font,
                fontSize: 14,
                fontWeight: 500,
                color: C.white,
                background: C.secondary,
                border: "none",
                borderRadius: 8,
                padding: "12px 0",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {/* カーソル */}
      {!isModalOpen && frame < modalOpenFrame && (
        <Cursor
          x={cursorX}
          y={cursorY}
          clicking={frame >= modalOpenFrame - 3}
        />
      )}
    </AbsoluteFill>
  );
};

// ===================
// 10. ステップウィザードデモ
// ===================
export const Demo_Wizard: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 現在のステップ
  const step1End = startDelay + 35;
  const step2End = startDelay + 70;

  const currentStep = frame < step1End ? 1 : frame < step2End ? 2 : 3;

  const steps = [
    { number: 1, label: "Account", completed: currentStep > 1 },
    { number: 2, label: "Profile", completed: currentStep > 2 },
    { number: 3, label: "Complete", completed: false },
  ];

  // ボタンクリック
  const click1 = step1End - 5;
  const click2 = step2End - 5;

  // カーソル
  let cursorX = 800;
  let cursorY = 520;

  if (frame < click1) {
    cursorX = lerp(frame, [startDelay, click1], [600, 800], EASE.smooth);
    cursorY = lerp(frame, [startDelay, click1], [300, 520], EASE.smooth);
  } else if (frame < click2) {
    cursorX = lerp(frame, [step1End + 5, click2], [600, 800], EASE.smooth);
    cursorY = lerp(frame, [step1End + 5, click2], [300, 520], EASE.smooth);
  }

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* ステッププログレス */}
      <div
        style={{
          position: "absolute",
          left: 200,
          top: 100,
          right: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {steps.map((step, i) => {
          const isActive = currentStep === step.number;
          const isCompleted = step.completed;

          const stepProgress = spring({
            frame: frame - startDelay - i * 15,
            fps,
            config: { damping: 15, stiffness: 150 },
          });

          return (
            <React.Fragment key={`step-${step.number}`}>
              {/* ステップサークル */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  transform: `scale(${stepProgress})`,
                  opacity: stepProgress,
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    background: isCompleted ? C.success : isActive ? C.accent : C.gray[800],
                    border: `2px solid ${isCompleted ? C.success : isActive ? C.accent : C.gray[700]}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: font,
                    fontSize: 18,
                    fontWeight: 600,
                    color: isCompleted || isActive ? C.white : C.gray[500],
                  }}
                >
                  {isCompleted ? "✓" : step.number}
                </div>
                <div
                  style={{
                    fontFamily: font,
                    fontSize: 14,
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? C.white : C.gray[500],
                  }}
                >
                  {step.label}
                </div>
              </div>

              {/* コネクターライン */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    background: C.gray[800],
                    marginTop: -30,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      height: "100%",
                      width: step.completed ? "100%" : "0%",
                      background: C.success,
                      transition: "width 0.3s",
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* ステップコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 200,
          top: 220,
          right: 200,
          bottom: 150,
          background: C.gray[900],
          borderRadius: 12,
          padding: 30,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 20,
            fontWeight: 600,
            color: C.white,
            marginBottom: 20,
          }}
        >
          {steps[currentStep - 1].label} Information
        </div>

        {/* ダミー入力フィールド */}
        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          {[1, 2].map((i) => (
            <div
              key={`field-${currentStep}-${i}`}
              style={{
                height: 48,
                background: C.gray[800],
                borderRadius: 8,
                border: `1px solid ${C.gray[700]}`,
              }}
            />
          ))}
        </div>
      </div>

      {/* ナビゲーションボタン */}
      <div
        style={{
          position: "absolute",
          left: 200,
          right: 200,
          bottom: 80,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 14,
            color: currentStep === 1 ? C.gray[600] : C.gray[300],
            background: C.gray[800],
            border: "none",
            borderRadius: 8,
            padding: "12px 30px",
            cursor: currentStep === 1 ? "not-allowed" : "pointer",
          }}
        >
          Back
        </button>
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 14,
            fontWeight: 500,
            color: C.white,
            background: currentStep === 3 ? C.success : C.accent,
            border: "none",
            borderRadius: 8,
            padding: "12px 30px",
            cursor: "pointer",
          }}
        >
          {currentStep === 3 ? "Finish" : "Next"}
        </button>
      </div>

      {/* カーソル */}
      {currentStep < 3 && (
        <Cursor
          x={cursorX}
          y={cursorY}
          clicking={
            (frame >= click1 - 2 && frame < click1 + 3) ||
            (frame >= click2 - 2 && frame < click2 + 3)
          }
        />
      )}
    </AbsoluteFill>
  );
};

// ===================
// 11. 検索フィルターデモ
// ===================
export const Demo_SearchFilter: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 検索入力
  const searchText = "design";
  const typingStart = startDelay + 15;
  const typedChars = Math.floor(lerp(frame, [typingStart, typingStart + 30], [0, searchText.length]));

  // フィルター選択
  const filterFrame = startDelay + 60;
  const isFiltered = frame >= filterFrame;

  // 検索結果
  const allItems = [
    { id: "result-1", name: "Design System", tag: "design" },
    { id: "result-2", name: "Marketing Plan", tag: "marketing" },
    { id: "result-3", name: "Design Guidelines", tag: "design" },
    { id: "result-4", name: "Brand Assets", tag: "brand" },
    { id: "result-5", name: "UI Design Kit", tag: "design" },
  ];

  const filteredItems = isFiltered
    ? allItems.filter((item) => item.tag === "design")
    : typedChars > 0
    ? allItems.filter((item) => item.name.toLowerCase().includes(searchText.slice(0, typedChars).toLowerCase()))
    : allItems;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 80,
          right: 100,
        }}
      >
        {/* 検索バー */}
        <div
          style={{
            display: "flex",
            gap: 15,
            marginBottom: 30,
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: C.gray[900],
              borderRadius: 10,
              padding: "12px 18px",
              border: `2px solid ${typedChars > 0 ? C.accent : C.gray[700]}`,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke={C.gray[500]} strokeWidth="2" />
              <path d="M14 14L18 18" stroke={C.gray[500]} strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: font, fontSize: 15, color: C.white }}>
              {searchText.slice(0, typedChars)}
            </span>
            {typedChars < searchText.length && Math.floor(frame / 15) % 2 === 0 && (
              <span style={{ width: 2, height: 18, background: C.accent }} />
            )}
          </div>

          {/* フィルターボタン */}
          <button
            type="button"
            style={{
              fontFamily: font,
              fontSize: 14,
              color: isFiltered ? C.white : C.gray[400],
              background: isFiltered ? C.accent : C.gray[900],
              border: `1px solid ${isFiltered ? C.accent : C.gray[700]}`,
              borderRadius: 10,
              padding: "12px 20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2 4H14M4 8H12M6 12H10"
                stroke={isFiltered ? C.white : C.gray[500]}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Filter
          </button>
        </div>

        {/* 結果数 */}
        <div
          style={{
            fontFamily: font,
            fontSize: 14,
            color: C.gray[500],
            marginBottom: 20,
          }}
        >
          {filteredItems.length} results
        </div>

        {/* 結果リスト */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filteredItems.map((item) => {
            const itemProgress = spring({
              frame: frame - startDelay - 10,
              fps,
              config: { damping: 15, stiffness: 150 },
            });

            return (
              <div
                key={item.id}
                style={{
                  background: C.gray[900],
                  borderRadius: 10,
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transform: `translateY(${(1 - itemProgress) * 20}px)`,
                  opacity: itemProgress,
                }}
              >
                <span style={{ fontFamily: font, fontSize: 15, color: C.white }}>
                  {item.name}
                </span>
                <span
                  style={{
                    fontFamily: font,
                    fontSize: 12,
                    color: item.tag === "design" ? C.accent : C.gray[500],
                    padding: "4px 10px",
                    background: item.tag === "design" ? `${C.accent}20` : C.gray[800],
                    borderRadius: 4,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* カーソル */}
      <Cursor
        x={lerp(frame, [startDelay, filterFrame - 5], [500, 980], EASE.smooth)}
        y={lerp(frame, [startDelay, filterFrame - 5], [300, 110], EASE.smooth)}
        clicking={frame >= filterFrame - 3 && frame < filterFrame + 2}
      />
    </AbsoluteFill>
  );
};

// ===================
// 12. ブラウザアドレスバーデモ
// ===================
export const Demo_AddressBar: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  // URL入力
  const url = "app.example.com/dashboard";
  const typingStart = startDelay + 20;
  const typedChars = Math.floor(lerp(frame, [typingStart, typingStart + 60], [0, url.length]));

  // Enter押下
  const enterFrame = startDelay + 90;
  const isNavigating = frame >= enterFrame;

  // ページロード
  const loadProgress = lerp(frame, [enterFrame, enterFrame + 30], [0, 100]);

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* ブラウザウィンドウ */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          right: 80,
          bottom: 60,
          background: C.gray[900],
          borderRadius: 12,
          overflow: "hidden",
          border: `1px solid ${C.gray[800]}`,
        }}
      >
        {/* ブラウザヘッダー */}
        <div
          style={{
            height: 50,
            background: C.gray[800],
            display: "flex",
            alignItems: "center",
            padding: "0 15px",
            gap: 15,
          }}
        >
          {/* ウィンドウボタン */}
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
          </div>

          {/* ナビゲーションボタン */}
          <div style={{ display: "flex", gap: 10 }}>
            <span style={{ color: C.gray[500], fontSize: 18 }}>←</span>
            <span style={{ color: C.gray[600], fontSize: 18 }}>→</span>
          </div>

          {/* アドレスバー */}
          <div
            style={{
              flex: 1,
              height: 32,
              background: C.gray[700],
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              gap: 8,
              border: typedChars > 0 && !isNavigating ? `1px solid ${C.accent}` : "1px solid transparent",
            }}
          >
            {/* HTTPS アイコン */}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="2" y="6" width="10" height="7" rx="1" stroke={C.gray[500]} strokeWidth="1.5" />
              <path d="M4 6V4a3 3 0 116 0v2" stroke={C.gray[500]} strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            <span style={{ fontFamily: font, fontSize: 13, color: C.white }}>
              {url.slice(0, typedChars)}
            </span>

            {!isNavigating && Math.floor(frame / 15) % 2 === 0 && (
              <span style={{ width: 1, height: 14, background: C.accent }} />
            )}
          </div>

          {/* 更新ボタン */}
          <span
            style={{
              color: C.gray[500],
              fontSize: 16,
              transform: isNavigating ? `rotate(${(frame - enterFrame) * 10}deg)` : "none",
            }}
          >
            ⟳
          </span>
        </div>

        {/* ローディングバー */}
        {isNavigating && loadProgress < 100 && (
          <div
            style={{
              height: 3,
              background: C.gray[900],
            }}
          >
            <div
              style={{
                width: `${loadProgress}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${C.accent}, ${C.secondary})`,
              }}
            />
          </div>
        )}

        {/* ページコンテンツ */}
        <div
          style={{
            height: "calc(100% - 50px)",
            padding: 30,
            opacity: isNavigating ? lerp(frame, [enterFrame + 20, enterFrame + 40], [0, 1]) : 0.3,
          }}
        >
          {isNavigating && loadProgress >= 50 && (
            <>
              <div
                style={{
                  fontFamily: font,
                  fontSize: 24,
                  fontWeight: 600,
                  color: C.white,
                  marginBottom: 20,
                }}
              >
                Dashboard
              </div>
              <div style={{ display: "flex", gap: 20 }}>
                <div style={{ flex: 1, height: 150, background: C.gray[800], borderRadius: 8 }} />
                <div style={{ flex: 1, height: 150, background: C.gray[800], borderRadius: 8 }} />
              </div>
            </>
          )}

          {!isNavigating && (
            <div
              style={{
                fontFamily: font,
                fontSize: 16,
                color: C.gray[600],
                textAlign: "center",
                marginTop: 100,
              }}
            >
              Enter URL to navigate...
            </div>
          )}
        </div>
      </div>

      {/* キーボードヒント */}
      <div
        style={{
          position: "absolute",
          left: 100,
          bottom: 30,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: isNavigating ? 1 : lerp(frame, [typingStart + 50, typingStart + 60], [0, 1]),
        }}
      >
        <div
          style={{
            padding: "6px 12px",
            background: C.gray[800],
            borderRadius: 6,
            fontFamily: font,
            fontSize: 12,
            color: C.gray[400],
          }}
        >
          {isNavigating ? "Loading..." : "Press Enter ↵"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
