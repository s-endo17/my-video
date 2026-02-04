/**
 * Pro UI Animations - UI/UXアニメーション集
 * 
 * アプリUIコンポーネントのモーションデザイン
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
    50: "#fafafa",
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
  warning: "#f59e0b",
  danger: "#ef4444",
};

const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  overshoot: Easing.bezier(0.34, 1.56, 0.64, 1),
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
// 1. ボタンアニメーション - ホバー&クリック
// ===================
export const UI_Button: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hoverStart = startDelay + 20;
  const clickStart = startDelay + 45;
  const releaseStart = startDelay + 55;

  const scale = spring({
    frame:
      frame < clickStart
        ? 0
        : frame < releaseStart
        ? frame - clickStart
        : releaseStart - clickStart - (frame - releaseStart) * 2,
    fps,
    config: { damping: 10, stiffness: 300 },
  });

  const buttonScale = 1 - scale * 0.05;
  const isHovered = frame >= hoverStart;
  const isClicked = frame >= clickStart && frame < releaseStart;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* メインボタン */}
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 18,
            fontWeight: 600,
            color: C.white,
            background: isClicked
              ? C.accent
              : isHovered
              ? `linear-gradient(135deg, ${C.accent}, ${C.secondary})`
              : C.accent,
            border: "none",
            borderRadius: 12,
            padding: "16px 48px",
            cursor: "pointer",
            transform: `scale(${buttonScale})`,
            boxShadow: isHovered
              ? `0 10px 40px ${C.accent}60`
              : `0 4px 20px ${C.accent}30`,
            transition: "box-shadow 0.3s",
          }}
        >
          Get Started
        </button>

        {/* セカンダリボタン */}
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 16,
            fontWeight: 500,
            color: C.gray[300],
            background: "transparent",
            border: `2px solid ${C.gray[700]}`,
            borderRadius: 12,
            padding: "14px 40px",
            cursor: "pointer",
            opacity: lerp(frame, [startDelay + 30, startDelay + 50], [0, 1]),
          }}
        >
          Learn More
        </button>
      </div>

      {/* カーソル */}
      <div
        style={{
          position: "absolute",
          left: lerp(frame, [startDelay, hoverStart], [200, 640]),
          top: lerp(frame, [startDelay, hoverStart], [500, 360]),
          width: 20,
          height: 20,
          borderLeft: `3px solid ${C.white}`,
          borderTop: `3px solid ${C.white}`,
          transform: "rotate(-45deg)",
          opacity: lerp(frame, [startDelay, startDelay + 10], [0, 1]),
        }}
      />

      {/* ラベル */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          fontFamily: font,
          fontSize: 14,
          color: C.gray[500],
          letterSpacing: 2,
        }}
      >
        BUTTON INTERACTION
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 2. カードアニメーション - ホバーエフェクト
// ===================
export const UI_Card: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // メインカードのアニメーション
  const mainProgress = spring({
    frame: frame - startDelay,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  // サブカードのアニメーション
  const subProgress = spring({
    frame: frame - startDelay - 15,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  // ホバーエフェクト（フレームベース）
  const hoverStart = startDelay + 50;
  const isHovered = frame >= hoverStart;
  const hoverScale = isHovered ? 1.02 : 1;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* 背景装飾ライン */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          width: lerp(frame, [startDelay + 20, startDelay + 50], [0, 200]),
          height: 1,
          background: C.gray[800],
        }}
      />

      {/* 左上のラベル */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 80,
          fontFamily: font,
          fontSize: 11,
          color: C.gray[600],
          letterSpacing: 3,
          opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
        }}
      >
        FEATURED WORK
      </div>

      {/* メインカード（大きく左寄り） */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 140,
          width: 500,
          height: 380,
          background: C.gray[900],
          borderRadius: 4,
          overflow: "hidden",
          transform: `translateX(${(1 - mainProgress) * -100}px) scale(${hoverScale})`,
          opacity: mainProgress,
          border: `1px solid ${isHovered ? C.accent : C.gray[800]}`,
          transition: "border-color 0.3s",
        }}
      >
        {/* カード内のアクセントライン */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 4,
            height: "100%",
            background: C.accent,
          }}
        />
        
        {/* コンテンツエリア */}
        <div style={{ padding: "40px 40px 40px 50px" }}>
          <div
            style={{
              fontFamily: font,
              fontSize: 12,
              color: C.accent,
              letterSpacing: 2,
              marginBottom: 20,
            }}
          >
            01 — PROJECT
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 42,
              fontWeight: 700,
              color: C.white,
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Brand
            <br />
            Identity
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 15,
              color: C.gray[400],
              lineHeight: 1.7,
              maxWidth: 350,
            }}
          >
            Complete visual identity system including logo, typography, and brand guidelines.
          </div>
        </div>

        {/* 下部のタグ */}
        <div
          style={{
            position: "absolute",
            left: 50,
            bottom: 40,
            display: "flex",
            gap: 10,
          }}
        >
          {["Branding", "Strategy"].map((tag) => (
            <div
              key={`tag-${tag}`}
              style={{
                fontFamily: font,
                fontSize: 11,
                color: C.gray[500],
                padding: "6px 12px",
                border: `1px solid ${C.gray[800]}`,
                borderRadius: 2,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* サブカード（右側、小さめ、上にオフセット） */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 100,
          width: 280,
          background: C.gray[900],
          borderRadius: 4,
          padding: 30,
          transform: `translateY(${(1 - subProgress) * 50}px)`,
          opacity: subProgress,
          border: `1px solid ${C.gray[800]}`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 11,
            color: C.gray[600],
            letterSpacing: 2,
            marginBottom: 15,
          }}
        >
          NEXT UP
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 22,
            fontWeight: 600,
            color: C.white,
            marginBottom: 10,
          }}
        >
          Digital Platform
        </div>
        <div
          style={{
            fontFamily: font,
            fontSize: 13,
            color: C.gray[500],
            lineHeight: 1.6,
          }}
        >
          Web application design and development
        </div>
      </div>

      {/* 右下の番号装飾 */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 60,
          fontFamily: font,
          fontSize: 100,
          fontWeight: 200,
          color: C.gray[900],
          opacity: subProgress,
        }}
      >
        02
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 3. モーダルアニメーション
// ===================
export const UI_Modal: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const openStart = startDelay + 20;
  const closeStart = startDelay + 70;

  const isOpen = frame >= openStart && frame < closeStart;

  const backdropOpacity = isOpen
    ? lerp(frame, [openStart, openStart + 10], [0, 0.8])
    : lerp(frame, [closeStart, closeStart + 10], [0.8, 0]);

  const modalProgress = spring({
    frame: isOpen ? frame - openStart : closeStart - frame + 10,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* 背景コンテンツ */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          right: 60,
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
          Dashboard
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {[1, 2, 3].map((i) => (
            <div
              key={`bg-card-${i}`}
              style={{
                background: C.gray[900],
                borderRadius: 12,
                height: 150,
                opacity: 0.5,
              }}
            />
          ))}
        </div>
      </div>

      {/* バックドロップ */}
      <AbsoluteFill
        style={{
          background: C.black,
          opacity: backdropOpacity,
        }}
      />

      {/* モーダル */}
      {(isOpen || frame < closeStart + 15) && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${modalProgress})`,
            width: 500,
            background: C.gray[900],
            borderRadius: 20,
            padding: 40,
            opacity: modalProgress,
          }}
        >
          {/* 閉じるボタン */}
          <div
            style={{
              position: "absolute",
              right: 20,
              top: 20,
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: C.gray[500],
              fontSize: 24,
            }}
          >
            ×
          </div>

          {/* チェックマークアイコン（SVG） */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: `${C.success}20`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 25px",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12l5 5L19 7"
                stroke={C.success}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 22,
              fontWeight: 700,
              color: C.white,
              marginBottom: 12,
            }}
          >
            Account Created
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 15,
              color: C.gray[400],
              marginBottom: 30,
              lineHeight: 1.6,
            }}
          >
            Your account has been successfully created. You can now access all features.
          </div>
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
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ===================
// 4. 通知アニメーション - トースト
// ===================
export const UI_Toast: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const toasts = [
    { type: "success", message: "File uploaded successfully", icon: "✓", color: C.success, delay: 0 },
    { type: "warning", message: "Storage almost full", icon: "⚠", color: C.warning, delay: 25 },
    { type: "error", message: "Connection failed", icon: "✕", color: C.danger, delay: 50 },
  ];

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      {/* 背景 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          fontFamily: font,
          fontSize: 24,
          fontWeight: 600,
          color: C.white,
        }}
      >
        Notifications
      </div>

      {/* トースト */}
      <div
        style={{
          position: "absolute",
          right: 40,
          top: 40,
          display: "flex",
          flexDirection: "column",
          gap: 15,
        }}
      >
        {toasts.map((toast) => {
          const showFrame = startDelay + toast.delay;
          const hideFrame = showFrame + 60;
          const isVisible = frame >= showFrame && frame < hideFrame;

          const enterProgress = spring({
            frame: frame - showFrame,
            fps,
            config: { damping: 15, stiffness: 200 },
          });

          const exitProgress =
            frame >= hideFrame - 10
              ? lerp(frame, [hideFrame - 10, hideFrame], [1, 0], EASE.out)
              : 1;

          if (!isVisible && frame >= hideFrame) return null;

          return (
            <div
              key={`toast-${toast.type}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 15,
                background: C.gray[900],
                borderRadius: 12,
                padding: "16px 24px",
                borderLeft: `4px solid ${toast.color}`,
                transform: `translateX(${(1 - enterProgress) * 100}px)`,
                opacity: enterProgress * exitProgress,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  background: `${toast.color}20`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: toast.color,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {toast.icon}
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontSize: 14,
                  color: C.white,
                }}
              >
                {toast.message}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 5. ナビゲーションメニュー
// ===================
export const UI_Navigation: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const menuItems = ["Home", "Products", "About", "Contact"];
  const activeIndex = Math.floor((frame - startDelay) / 25) % menuItems.length;

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* ナビゲーションバー */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 80,
          background: C.gray[900],
          borderBottom: `1px solid ${C.gray[800]}`,
          display: "flex",
          alignItems: "center",
          padding: "0 60px",
          justifyContent: "space-between",
        }}
      >
        {/* ロゴ */}
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 800,
            color: C.white,
          }}
        >
          BRAND
        </div>

        {/* メニュー */}
        <div style={{ display: "flex", gap: 40 }}>
          {menuItems.map((item, i) => {
            const isActive = i === activeIndex;
            const progress = spring({
              frame: isActive ? frame - startDelay - i * 25 : 0,
              fps,
              config: { damping: 15, stiffness: 200 },
            });

            return (
              <div
                key={`nav-${item}`}
                style={{
                  position: "relative",
                  fontFamily: font,
                  fontSize: 16,
                  fontWeight: 500,
                  color: isActive ? C.white : C.gray[500],
                  cursor: "pointer",
                }}
              >
                {item}
                {/* アンダーライン */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -8,
                    left: 0,
                    width: `${progress * 100}%`,
                    height: 2,
                    background: C.accent,
                    borderRadius: 1,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <button
          type="button"
          style={{
            fontFamily: font,
            fontSize: 14,
            fontWeight: 600,
            color: C.white,
            background: C.accent,
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button>
      </div>

      {/* コンテンツエリア */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 60,
          fontFamily: font,
          fontSize: 48,
          fontWeight: 700,
          color: C.white,
          opacity: lerp(frame, [startDelay, startDelay + 30], [0, 1]),
        }}
      >
        {menuItems[activeIndex]}
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 6. ドロップダウンメニュー
// ===================
export const UI_Dropdown: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const openFrame = startDelay + 20;
  const isOpen = frame >= openFrame;

  const options = ["Option 1", "Option 2", "Option 3", "Option 4"];

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          transform: "translateX(-50%)",
        }}
      >
        {/* トリガー */}
        <div
          style={{
            width: 300,
            padding: "14px 20px",
            background: C.gray[900],
            borderRadius: 10,
            border: `1px solid ${isOpen ? C.accent : C.gray[700]}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <span style={{ fontFamily: font, fontSize: 16, color: C.white }}>
            Select option
          </span>
          <span
            style={{
              color: C.gray[500],
              transform: `rotate(${isOpen ? 180 : 0}deg)`,
              transition: "transform 0.3s",
            }}
          >
            ▼
          </span>
        </div>

        {/* ドロップダウンメニュー */}
        {isOpen && (
          <div
            style={{
              marginTop: 8,
              background: C.gray[900],
              borderRadius: 10,
              border: `1px solid ${C.gray[700]}`,
              overflow: "hidden",
            }}
          >
            {options.map((option, i) => {
              const itemProgress = spring({
                frame: frame - openFrame - i * 3,
                fps,
                config: { damping: 15, stiffness: 200 },
              });

              const isHovered = Math.floor((frame - openFrame - 20) / 15) === i;

              return (
                <div
                  key={`dropdown-${option}`}
                  style={{
                    padding: "14px 20px",
                    fontFamily: font,
                    fontSize: 16,
                    color: C.white,
                    background: isHovered ? C.gray[800] : "transparent",
                    transform: `translateX(${(1 - itemProgress) * 20}px)`,
                    opacity: itemProgress,
                    cursor: "pointer",
                  }}
                >
                  {option}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: font,
          fontSize: 14,
          color: C.gray[600],
          letterSpacing: 2,
        }}
      >
        DROPDOWN MENU
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 7. スイッチ/トグル
// ===================
export const UI_Toggle: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const toggleFrame = startDelay + 30;
  const isOn = frame >= toggleFrame;

  const knobProgress = spring({
    frame: isOn ? frame - toggleFrame : toggleFrame - frame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const knobX = interpolate(knobProgress, [0, 1], [4, 36]);

  return (
    <AbsoluteFill style={{ background: C.black }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* トグルスイッチ */}
        <div
          style={{
            width: 70,
            height: 38,
            background: isOn ? C.accent : C.gray[700],
            borderRadius: 19,
            position: "relative",
            cursor: "pointer",
            transition: "background 0.3s",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: knobX,
              top: 4,
              width: 30,
              height: 30,
              background: C.white,
              borderRadius: "50%",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            }}
          />
        </div>

        {/* ステータス */}
        <div
          style={{
            fontFamily: font,
            fontSize: 24,
            fontWeight: 600,
            color: isOn ? C.success : C.gray[500],
          }}
        >
          {isOn ? "ON" : "OFF"}
        </div>

        {/* 設定項目 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            marginTop: 40,
          }}
        >
          {["Dark Mode", "Notifications", "Auto-save"].map((item, i) => (
            <div
              key={`setting-${item}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: 300,
                padding: "12px 0",
                borderBottom: `1px solid ${C.gray[800]}`,
                opacity: lerp(frame, [startDelay + 10 + i * 8, startDelay + 25 + i * 8], [0, 1]),
              }}
            >
              <span style={{ fontFamily: font, fontSize: 16, color: C.white }}>
                {item}
              </span>
              <div
                style={{
                  width: 44,
                  height: 24,
                  background: i === 0 ? C.accent : C.gray[700],
                  borderRadius: 12,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 8. ローディングアニメーション
// ===================
export const UI_Loading: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const spinnerRotation = (frame - startDelay) * 6;
  const dotCount = 3;
  const dotDelay = 8;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 60,
        }}
      >
        {/* スピナー */}
        <div
          style={{
            width: 60,
            height: 60,
            border: `4px solid ${C.gray[800]}`,
            borderTopColor: C.accent,
            borderRadius: "50%",
            transform: `rotate(${spinnerRotation}deg)`,
          }}
        />

        {/* ドットローダー */}
        <div style={{ display: "flex", gap: 12 }}>
          {Array.from({ length: dotCount }).map((_, i) => {
            const bounce = Math.sin((frame - startDelay - i * dotDelay) * 0.2) * 10;
            return (
              <div
                key={`dot-${i}-loader`}
                style={{
                  width: 12,
                  height: 12,
                  background: C.accent,
                  borderRadius: "50%",
                  transform: `translateY(${bounce}px)`,
                }}
              />
            );
          })}
        </div>

        {/* プログレスバー */}
        <div
          style={{
            width: 200,
            height: 6,
            background: C.gray[800],
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${((frame - startDelay) % 100)}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${C.accent}, ${C.secondary})`,
              borderRadius: 3,
            }}
          />
        </div>

        {/* スケルトン */}
        <div
          style={{
            width: 300,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {[100, 80, 60].map((width, i) => {
            const shimmerX = ((frame - startDelay) * 3) % 400 - 100;
            return (
              <div
                key={`skeleton-${width}`}
                style={{
                  width: `${width}%`,
                  height: 16,
                  background: C.gray[800],
                  borderRadius: 4,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: shimmerX,
                    top: 0,
                    width: 100,
                    height: "100%",
                    background: `linear-gradient(90deg, transparent, ${C.gray[700]}, transparent)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: font,
          fontSize: 14,
          color: C.gray[600],
          letterSpacing: 2,
        }}
      >
        LOADING STATES
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 9. タブアニメーション
// ===================
export const UI_Tabs: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tabs = ["Overview", "Analytics", "Reports", "Settings"];
  const activeTab = Math.floor((frame - startDelay) / 30) % tabs.length;

  return (
    <AbsoluteFill style={{ background: C.black }}>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          right: 60,
        }}
      >
        {/* タブヘッダー */}
        <div
          style={{
            display: "flex",
            gap: 0,
            borderBottom: `1px solid ${C.gray[800]}`,
            marginBottom: 40,
          }}
        >
          {tabs.map((tab, i) => {
            const isActive = i === activeTab;
            const indicatorWidth = spring({
              frame: isActive ? frame - startDelay - i * 30 : 0,
              fps,
              config: { damping: 15, stiffness: 200 },
            });

            return (
              <div
                key={`tab-${tab}`}
                style={{
                  padding: "16px 32px",
                  fontFamily: font,
                  fontSize: 16,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? C.white : C.gray[500],
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                {tab}
                <div
                  style={{
                    position: "absolute",
                    bottom: -1,
                    left: 0,
                    width: `${indicatorWidth * 100}%`,
                    height: 2,
                    background: C.accent,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* タブコンテンツ */}
        <div
          style={{
            background: C.gray[900],
            borderRadius: 12,
            padding: 30,
            opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
          }}
        >
          <div
            style={{
              fontFamily: font,
              fontSize: 24,
              fontWeight: 600,
              color: C.white,
              marginBottom: 15,
            }}
          >
            {tabs[activeTab]}
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: 16,
              color: C.gray[400],
            }}
          >
            Content for {tabs[activeTab].toLowerCase()} tab goes here.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ===================
// 10. 入力フォーム
// ===================
export const UI_Form: React.FC<{
  startDelay?: number;
}> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();

  const typingStart = startDelay + 30;
  const typedText = "john@example.com";
  const charsToShow = Math.floor(
    lerp(frame, [typingStart, typingStart + typedText.length * 3], [0, typedText.length])
  );
  const displayText = typedText.slice(0, charsToShow);

  const focusedField = frame < typingStart ? -1 : 0;

  return (
    <AbsoluteFill style={{ background: C.gray[950] }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 28,
            fontWeight: 700,
            color: C.white,
            textAlign: "center",
            marginBottom: 40,
            opacity: lerp(frame, [startDelay, startDelay + 20], [0, 1]),
          }}
        >
          Sign In
        </div>

        {/* Email入力 */}
        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              fontFamily: font,
              fontSize: 14,
              color: C.gray[400],
              display: "block",
              marginBottom: 8,
            }}
          >
            Email
          </label>
          <div
            style={{
              padding: "14px 16px",
              background: C.gray[900],
              borderRadius: 10,
              border: `2px solid ${focusedField === 0 ? C.accent : C.gray[700]}`,
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: font,
                fontSize: 16,
                color: displayText ? C.white : C.gray[600],
                flex: 1,
              }}
            >
              {displayText || "Enter your email"}
            </span>
            {focusedField === 0 && (
              <span
                style={{
                  width: 2,
                  height: 20,
                  background: C.accent,
                  opacity: Math.floor(frame / 15) % 2,
                }}
              />
            )}
          </div>
        </div>

        {/* Password入力 */}
        <div style={{ marginBottom: 30 }}>
          <label
            style={{
              fontFamily: font,
              fontSize: 14,
              color: C.gray[400],
              display: "block",
              marginBottom: 8,
            }}
          >
            Password
          </label>
          <div
            style={{
              padding: "14px 16px",
              background: C.gray[900],
              borderRadius: 10,
              border: `2px solid ${C.gray[700]}`,
            }}
          >
            <span style={{ fontFamily: font, fontSize: 16, color: C.gray[600] }}>
              Enter your password
            </span>
          </div>
        </div>

        {/* ボタン */}
        <button
          type="button"
          style={{
            width: "100%",
            fontFamily: font,
            fontSize: 16,
            fontWeight: 600,
            color: C.white,
            background: C.accent,
            border: "none",
            borderRadius: 10,
            padding: "16px 0",
            cursor: "pointer",
            opacity: lerp(frame, [startDelay + 20, startDelay + 40], [0, 1]),
          }}
        >
          Sign In
        </button>

        {/* リンク */}
        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            fontFamily: font,
            fontSize: 14,
            color: C.gray[500],
            opacity: lerp(frame, [startDelay + 30, startDelay + 50], [0, 1]),
          }}
        >
          Don't have an account?{" "}
          <span style={{ color: C.accent, cursor: "pointer" }}>Sign Up</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
