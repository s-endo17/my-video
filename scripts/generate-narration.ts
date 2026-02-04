/**
 * ElevenLabs でナレーション音声を生成するスクリプト
 *
 * 使い方:
 *   npx tsx scripts/generate-narration.ts
 *
 * 出力:
 *   - public/narration.mp3  - 音声ファイル
 *   - public/narration.json - タイムスタンプデータ
 */

import "dotenv/config";
import * as fs from "fs";
import * as path from "path";

// ナレーションスクリプト（シーンごと）- ACLI Promo用
const NARRATION_SCRIPT = [
  {
    id: "title",
    text: "ACLI. Agent CLI. The lightweight CLI protocol for AI agents.",
    startFrame: 0,
  },
  {
    id: "problem",
    text: "Traditional MCP tools consume precious context window space. One hundred tools means one hundred schema definitions.",
    startFrame: 120,
  },
  {
    id: "solution",
    text: "ACLI solves this. One tool. All commands. Dynamic discovery via help.",
    startFrame: 300,
  },
  {
    id: "code",
    text: "Define commands with type-safe TypeScript. Zod validation. Full inference.",
    startFrame: 510,
  },
  {
    id: "features",
    text: "Single tool per domain. Shell-less security. Type-safe arguments.",
    startFrame: 750,
  },
  {
    id: "install",
    text: "Get started in seconds. npm install acli.",
    startFrame: 900,
  },
  {
    id: "ending",
    text: "ACLI. Build AI-powered CLIs with ease.",
    startFrame: 1020,
  },
];

// ElevenLabs API設定
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

// モデル設定 - v3は最新の感情豊かなモデル
// https://elevenlabs.io/docs/overview/models#eleven-v3
const MODEL_ID = "eleven_v3"; // 最新モデル、70+言語対応、感情表現が豊か

// ボイス設定 - 英語ナレーション用
const VOICE_ID = "nPczCjzI2devNBz1zQrb"; // "Brian" - 男性、ナレーター
// 他の選択肢:
// "EXAVITQu4vr4xnSDxMaL" - Bella (女性、落ち着いた声)
// "21m00Tcm4TlvDq8ikWAM" - Rachel (女性、ニュース風)
// "AZnzlk1XvdvUeBnXmlld" - Domi (女性、若い)
// "pNInz6obpgDQGcFmaJgB" - Adam (男性、ナレーター風)
// "cgSgspJ2msm6clMCkdW9" - Jessica (女性、会話的)

interface AlignmentData {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

interface ElevenLabsResponse {
  audio_base64: string;
  alignment: AlignmentData;
}

async function generateNarration(text: string): Promise<ElevenLabsResponse> {
  if (!ELEVENLABS_API_KEY || ELEVENLABS_API_KEY === "your_api_key_here") {
    throw new Error(
      "ELEVENLABS_API_KEY が設定されていません。\n" +
      ".env ファイルに正しいAPIキーを設定してください。"
    );
  }

  console.log(`🎙️ 生成中: "${text.substring(0, 30)}..."`);

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY,
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID, // eleven_v3 - 最新の感情豊かなモデル
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.4, // v3ではスタイルをやや強めに
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`ElevenLabs API エラー: ${response.status} - ${error}`);
  }

  return response.json();
}

// 複数のナレーションを連結して1つの音声ファイルにする
async function generateFullNarration() {
  const outputDir = path.join(process.cwd(), "public");

  // public ディレクトリがなければ作成
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 全テキストを連結（間に無音を入れるためピリオドとスペースを追加）
  const fullText = NARRATION_SCRIPT.map((s) => s.text).join("... "); // 英語用の区切り

  console.log("🎬 ナレーション生成開始...\n");
  console.log("📝 スクリプト:");
  NARRATION_SCRIPT.forEach((s, i) => {
    console.log(`   ${i + 1}. ${s.text}`);
  });
  console.log("");

  try {
    const result = await generateNarration(fullText);

    // Base64をデコードしてMP3として保存
    const audioBuffer = Buffer.from(result.audio_base64, "base64");
    const audioPath = path.join(outputDir, "narration.mp3");
    fs.writeFileSync(audioPath, audioBuffer);
    console.log(`\n✅ 音声ファイル保存: ${audioPath}`);

    // タイムスタンプデータを処理
    const alignment = result.alignment;

    // 文字ごとのタイミングを単語/フレーズごとに集約
    const segments: Array<{
      id: string;
      text: string;
      startTime: number;
      endTime: number;
      startFrame: number;
      endFrame: number;
    }> = [];

    let charIndex = 0;
    const fps = 30;

    for (const script of NARRATION_SCRIPT) {
      const textLength = script.text.length;
      const startTime = alignment.character_start_times_seconds[charIndex] || 0;
      const endCharIndex = Math.min(
        charIndex + textLength,
        alignment.character_end_times_seconds.length - 1
      );
      const endTime = alignment.character_end_times_seconds[endCharIndex] || startTime + 3;

      segments.push({
        id: script.id,
        text: script.text,
        startTime,
        endTime,
        startFrame: Math.round(startTime * fps),
        endFrame: Math.round(endTime * fps),
      });

      // 次のセグメントへ（区切り文字分も考慮）
      charIndex += textLength + 4; // "... " = 4文字分
    }

    // JSONとして保存
    const narrationData = {
      fps,
      totalDuration: alignment.character_end_times_seconds.slice(-1)[0] || 0,
      totalFrames: Math.round(
        (alignment.character_end_times_seconds.slice(-1)[0] || 0) * fps
      ),
      segments,
      // 生のアライメントデータも保存（字幕用）
      rawAlignment: {
        characters: alignment.characters,
        startTimes: alignment.character_start_times_seconds,
        endTimes: alignment.character_end_times_seconds,
      },
    };

    const jsonPath = path.join(outputDir, "narration.json");
    fs.writeFileSync(jsonPath, JSON.stringify(narrationData, null, 2));
    console.log(`✅ タイミングデータ保存: ${jsonPath}`);

    console.log("\n📊 生成結果:");
    console.log(`   総再生時間: ${narrationData.totalDuration.toFixed(2)}秒`);
    console.log(`   総フレーム数: ${narrationData.totalFrames}フレーム`);
    console.log("\n📍 セグメント:");
    segments.forEach((seg) => {
      console.log(
        `   [${seg.startFrame}-${seg.endFrame}] ${seg.text.substring(0, 20)}...`
      );
    });

    // Root.tsx のdurationInFramesを自動更新
    await updateRootDuration(narrationData.totalFrames);

    console.log("\n🎉 完了！次のコマンドでレンダリングできます:");
    console.log("   npx remotion render NarratedShowcase out/narrated.mp4");

  } catch (error) {
    console.error("\n❌ エラー:", error);
    process.exit(1);
  }
}

// Root.tsx の NarratedShowcase のdurationInFramesを更新
async function updateRootDuration(totalFrames: number) {
  const rootPath = path.join(process.cwd(), "src/Root.tsx");

  if (!fs.existsSync(rootPath)) {
    console.log("⚠️ src/Root.tsx が見つかりません。手動でdurationを更新してください。");
    return;
  }

  let content = fs.readFileSync(rootPath, "utf-8");

  // フィナーレ用にバッファを追加（最後のセグメント終了後も少し余韻を持たせる）
  const bufferFrames = 90; // 3秒の余韻
  const newDuration = totalFrames + bufferFrames;

  // NarratedShowcase の durationInFrames を更新
  // パターン: id="NarratedShowcase" ... durationInFrames={数字}
  const regex = /(id="NarratedShowcase"[\s\S]*?durationInFrames=\{)\d+(\})/;

  if (regex.test(content)) {
    content = content.replace(regex, `$1${newDuration}$2`);
    fs.writeFileSync(rootPath, content);
    console.log(`\n✅ Root.tsx を更新: durationInFrames=${newDuration} (音声${totalFrames} + 余韻${bufferFrames})`);
  } else {
    console.log(`⚠️ Root.tsx の NarratedShowcase が見つかりません。手動で更新してください。`);
    console.log(`   推奨duration: ${newDuration} フレーム`);
  }
}

generateFullNarration();
