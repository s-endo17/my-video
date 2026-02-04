/**
 * BGMのBPMを解析するスクリプト
 */

import * as fs from "fs";
import * as path from "path";
import { analyze } from "web-audio-beat-detector";

async function analyzeBpm() {
  const bgmPath = path.join(process.cwd(), "public/bgm.mp3");

  if (!fs.existsSync(bgmPath)) {
    console.error("❌ public/bgm.mp3 が見つかりません");
    process.exit(1);
  }

  console.log("🎵 BGMを解析中...\n");

  try {
    // MP3ファイルを読み込み
    const audioBuffer = fs.readFileSync(bgmPath);

    // ArrayBufferに変換
    const arrayBuffer = audioBuffer.buffer.slice(
      audioBuffer.byteOffset,
      audioBuffer.byteOffset + audioBuffer.byteLength
    );

    // Web Audio APIでデコード（Node.js環境用のポリフィル）
    const { AudioContext } = await import("node-web-audio-api");
    const audioContext = new AudioContext();
    const decodedBuffer = await audioContext.decodeAudioData(arrayBuffer);

    // BPM解析
    const result = await analyze(decodedBuffer);

    console.log("📊 解析結果:");
    console.log(`   BPM: ${result.bpm.toFixed(1)}`);
    console.log(`   オフセット: ${result.offset.toFixed(3)}秒`);

    // ビートタイミングを計算
    const fps = 30;
    const framesPerBeat = (60 / result.bpm) * fps;

    console.log(`\n🎯 ビート情報:`);
    console.log(`   1ビート = ${framesPerBeat.toFixed(1)}フレーム (${(60/result.bpm).toFixed(3)}秒)`);
    console.log(`   4ビート = ${(framesPerBeat * 4).toFixed(1)}フレーム (${(240/result.bpm).toFixed(3)}秒)`);

    // 最初の数ビートのタイミング
    console.log(`\n📍 ビートタイミング (最初の16ビート):`);
    for (let i = 0; i < 16; i++) {
      const time = result.offset + (i * 60 / result.bpm);
      const frame = Math.round(time * fps);
      console.log(`   ビート${i + 1}: ${time.toFixed(3)}秒 (フレーム ${frame})`);
    }

    // JSONに保存
    const beatData = {
      bpm: result.bpm,
      offset: result.offset,
      framesPerBeat,
      fps,
    };

    const jsonPath = path.join(process.cwd(), "public/bgm-beats.json");
    fs.writeFileSync(jsonPath, JSON.stringify(beatData, null, 2));
    console.log(`\n✅ ビートデータ保存: ${jsonPath}`);

    await audioContext.close();
  } catch (error) {
    console.error("❌ 解析エラー:", error);
    process.exit(1);
  }
}

analyzeBpm();
