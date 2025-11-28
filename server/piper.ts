import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs/promises";
import path from "path";

const execAsync = promisify(exec);

const PIPER_VOICES_PATH =
  process.env.PIPER_VOICES_PATH ||
  path.join(process.env.HOME || "/root", "piper-voices");

const VOICE_MODELS: Record<string, string> = {
  en: "en_US-lessac-medium.onnx",
  "en-US": "en_US-lessac-medium.onnx",
  ar: "ar_JO-kareem-medium.onnx",
  bn: "bn_BD-medium.onnx",
  es: "es_ES-medium.onnx",
  fr: "fr_FR-medium.onnx",
};

export async function synthesizeSpeech(
  text: string,
  language: string = "en"
): Promise<Buffer> {
  const voiceModel = VOICE_MODELS[language] || VOICE_MODELS["en"];
  const modelPath = path.join(PIPER_VOICES_PATH, voiceModel);
  const outputPath = path.join("/tmp", `tts-${Date.now()}.wav`);

  try {
    await fs.access(modelPath);
  } catch {
    throw new Error(
      `Piper voice model not found at ${modelPath}. Please download the voice model.`
    );
  }

  try {
    const escapedText = text.replace(/"/g, '\\"').replace(/\n/g, " ");
    const command = `echo "${escapedText}" | piper --model ${modelPath} --output_file ${outputPath}`;

    await execAsync(command, { timeout: 60000 });

    const audioBuffer = await fs.readFile(outputPath);
    return audioBuffer;
  } catch (error: any) {
    console.error("Piper TTS error:", error.message);
    throw new Error(
      "Text-to-speech failed. Ensure Piper TTS is installed and configured."
    );
  } finally {
    await fs.unlink(outputPath).catch(() => {});
  }
}

export async function listAvailableVoices(): Promise<string[]> {
  try {
    const files = await fs.readdir(PIPER_VOICES_PATH);
    return files
      .filter((f) => f.endsWith(".onnx"))
      .map((f) => f.replace(".onnx", ""));
  } catch {
    return [];
  }
}

export async function checkPiperHealth(): Promise<boolean> {
  try {
    const { stdout } = await execAsync("which piper", { timeout: 5000 });
    if (!stdout.trim()) return false;

    const defaultVoice = path.join(PIPER_VOICES_PATH, VOICE_MODELS["en"]);
    await fs.access(defaultVoice);
    return true;
  } catch {
    return false;
  }
}
