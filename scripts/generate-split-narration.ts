/**
 * ナレーションを分割生成し、ビートに合わせて配置するスクリプト
 *
 * 使い方:
 *   npx tsx scripts/generate-split-narration.ts
 */

import "dotenv/config";
import * as fs from "fs";
import * as path from "path";

// ナレーションスクリプト
const NARRATION_SEGMENTS = [
  { id: "intro", text: "Remotion。Reactで動画を作る、新しい方法。" },
  { id: "features", text: "Three.jsで3Dグラフィックス。Lottieでプロ品質のアニメーション。" },
  { id: "dataviz", text: "データビジュアライゼーションも、コードで完全制御。" },
  { id: "parallax", text: "パララックス効果で、奥行きのある映像表現。" },
  { id: "finale", text: "すべてがプログラマブル。Remotion。" },
];

// ビートデータ（BPM 172.3）
const BEAT_FRAMES = [
  2, 11, 22, 33, 43, 57, 68, 78, 89, 100,      // ビート1-10
  114, 124, 135, 145, 156, 169, 181, 191, 202, 213, // ビート11-20
  226, 237, 247, 258, 268, 282, 293, 303, 314, 325, // ビート21-30
  339, 349, 360, 371, 381, 395, 406, 416, 427, 438, // ビート31-40
  451, 462, 472, 483, 493, 505, 515, 525, 536, 546, // ビート41-50
  557, 567, 578, 588, 599, 610, 621, 631, 642, 652, // ビート51-60
  663, 673, 684, 694, 705, 715, 726, 737, 747, 758, // ビート61-70
  768, 778, 789, 799, 810, 821, 831, 842, 852, 863, // ビート71-80
];

// 終了ポイント（8ビート区切り、ビート72）
const END_FRAME = 778;
const FPS = 30;

// ElevenLabs API設定
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const MODEL_ID = "eleven_v3";
const VOICE_ID = "EXAVITQu4vr4xnSDxMaL"; // Bella

interface GeneratedSegment {
  id: string;
  text: string;
  audioFile: string;
  durationSeconds: number;
  durationFrames: number;
  startFrame: number; // ビートにスナップした開始フレーム
}

async function generateSegmentAudio(text: string, outputPath: string): Promise<number> {
  if (!ELEVENLABS_API_KEY || ELEVENLABS_API_KEY === "your_api_key_here") {
    throw new Error("ELEVENLABS_API_KEY が設定されていません");
  }

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY,
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.4,
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`ElevenLabs API エラー: ${response.status} - ${error}`);
  }

  // MP3データを保存
  const audioBuffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(outputPath, audioBuffer);

  // MP3の長さを取得（簡易的にファイルサイズから推定、後でffprobeで正確に取得）
  // 実際の長さはffprobeで取得する
  return audioBuffer.length;
}

async function getAudioDuration(filePath: string): Promise<number> {
  // ffprobeで正確な長さを取得
  const { execSync } = await import("child_process");
  try {
    const result = execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`,
      { encoding: "utf-8" }
    );
    return parseFloat(result.trim());
  } catch {
    // ffprobeがない場合は推定値を使用
    console.log("⚠️ ffprobeが見つかりません。長さを推定します。");
    return 4; // デフォルト4秒
  }
}

function snapToBeat(frame: number): number {
  let closest = BEAT_FRAMES[0];
  let minDiff = Math.abs(frame - closest);

  for (const beat of BEAT_FRAMES) {
    const diff = Math.abs(frame - beat);
    if (diff < minDiff) {
      minDiff = diff;
      closest = beat;
    }
  }
  return closest;
}

async function generateAllSegments() {
  const outputDir = path.join(process.cwd(), "public");

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log("🎬 分割ナレーション生成開始...\n");
  console.log("📝 セグメント:");
  NARRATION_SEGMENTS.forEach((s, i) => {
    console.log(`   ${i + 1}. ${s.text}`);
  });
  console.log("");

  const segments: GeneratedSegment[] = [];
  let currentFrame = 0; // 最初のセグメントは0フレームから

  for (let i = 0; i < NARRATION_SEGMENTS.length; i++) {
    const seg = NARRATION_SEGMENTS[i];
    const audioPath = path.join(outputDir, `narration-${seg.id}.mp3`);

    console.log(`🎙️ [${i + 1}/${NARRATION_SEGMENTS.length}] ${seg.id}: "${seg.text.substring(0, 20)}..."`);

    // 音声生成
    await generateSegmentAudio(seg.text, audioPath);

    // 長さを取得
    const durationSeconds = await getAudioDuration(audioPath);
    const durationFrames = Math.ceil(durationSeconds * FPS);

    // 開始フレームをビートにスナップ（最初のセグメント以外）
    const startFrame = i === 0 ? 0 : snapToBeat(currentFrame);

    segments.push({
      id: seg.id,
      text: seg.text,
      audioFile: `narration-${seg.id}.mp3`,
      durationSeconds,
      durationFrames,
      startFrame,
    });

    console.log(`   ✓ ${durationSeconds.toFixed(2)}秒 (${durationFrames}フレーム), 開始: フレーム${startFrame}`);

    // 次のセグメントの開始位置を計算（現在のセグメント終了 + 少しの間）
    currentFrame = startFrame + durationFrames + 10; // 10フレーム（0.33秒）の間
  }

  // 最後のセグメントが終了フレームを超えないか確認
  const lastSeg = segments[segments.length - 1];
  const lastEndFrame = lastSeg.startFrame + lastSeg.durationFrames;

  if (lastEndFrame > END_FRAME) {
    console.log(`\n⚠️ 最後のセグメントが終了フレーム(${END_FRAME})を超えています: ${lastEndFrame}`);
    console.log("   → 終了フレームを調整します");
  }

  // 結果をJSONに保存
  const result = {
    fps: FPS,
    endFrame: END_FRAME,
    endTimeSeconds: END_FRAME / FPS,
    segments,
  };

  const jsonPath = path.join(outputDir, "narration-segments.json");
  fs.writeFileSync(jsonPath, JSON.stringify(result, null, 2));

  console.log(`\n✅ セグメントデータ保存: ${jsonPath}`);
  console.log("\n📊 生成結果:");
  console.log(`   終了フレーム: ${END_FRAME} (${(END_FRAME / FPS).toFixed(2)}秒)`);
  console.log("\n📍 タイムライン:");
  segments.forEach((seg) => {
    const endFrame = seg.startFrame + seg.durationFrames;
    console.log(`   [${seg.startFrame}-${endFrame}] ${seg.id}: ${seg.text.substring(0, 25)}...`);
  });

  // Root.tsxのdurationを更新
  await updateRootDuration(END_FRAME);

  console.log("\n🎉 完了！次のコマンドでレンダリングできます:");
  console.log("   npx remotion render NarratedShowcase out/narrated-perfect.mp4");
}

async function updateRootDuration(totalFrames: number) {
  const rootPath = path.join(process.cwd(), "src/Root.tsx");

  if (!fs.existsSync(rootPath)) {
    return;
  }

  let content = fs.readFileSync(rootPath, "utf-8");
  const regex = /(id="NarratedShowcase"[\s\S]*?durationInFrames=\{)\d+(\})/;

  if (regex.test(content)) {
    content = content.replace(regex, `$1${totalFrames}$2`);
    fs.writeFileSync(rootPath, content);
    console.log(`\n✅ Root.tsx を更新: durationInFrames=${totalFrames}`);
  }
}

generateAllSegments();
