/**
 * エンディングシーン - シンプルなロゴとキャッチコピー
 */

import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

export const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ロゴ
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // サブタイトル
  const subOpacity = lerp(frame, [30, 50], [0, 1]);
  const subY = lerp(frame, [30, 55], [15, 0], EASE.out);

  // キャッチコピー
  const tagOpacity = lerp(frame, [60, 80], [0, 1]);

  // パッケージ名
  const pkgOpacity = lerp(frame, [90, 110], [0, 1]);

  // フェードアウト
  const fadeOut = lerp(frame, [180, 210], [1, 0]);

  return (
    <AbsoluteFill style={{ background: C.black, opacity: fadeOut }}>
      {/* 控えめな背景グロー */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "45%",
          width: 400,
          height: 200,
          background: C.primary,
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(100px)",
          opacity: 0.1,
        }}
      />

      {/* メインコンテンツ */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        {/* ロゴ */}
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 120,
            fontWeight: 900,
            color: C.white,
            letterSpacing: -2,
            transform: `scale(${logoScale})`,
          }}
        >
          ACLI
        </div>

        {/* サブタイトル */}
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 22,
            color: C.primary,
            letterSpacing: 6,
            marginTop: -5,
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          AGENT CLI
        </div>

        {/* キャッチコピー */}
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 24,
            color: C.gray[400],
            marginTop: 50,
            opacity: tagOpacity,
          }}
        >
          Build AI-Powered CLIs with Ease
        </div>

        {/* パッケージ名 */}
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            color: C.gray[600],
            marginTop: 30,
            opacity: pkgOpacity,
          }}
        >
          @lifeprompt/acli
        </div>
      </div>
    </AbsoluteFill>
  );
};
