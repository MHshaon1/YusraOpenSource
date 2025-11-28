import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs/promises";
import path from "path";

const execAsync = promisify(exec);

const WHISPER_PATH = process.env.WHISPER_PATH || path.join(process.env.HOME || "/root", "whisper.cpp");
const WHISPER_MODEL = process.env.WHISPER_MODEL || "base";

export interface TranscriptionResult {
  text: string;
  language: string;
  confidence: number;
}

export async function transcribeAudio(
  audioPath: string,
  language: string = "en"
): Promise<TranscriptionResult> {
  const modelPath = path.join(WHISPER_PATH, "models", `ggml-${WHISPER_MODEL}.bin`);

  try {
    await fs.access(modelPath);
  } catch {
    throw new Error(
      `Whisper model not found at ${modelPath}. Please download the model.`
    );
  }

  try {
    const command = `${WHISPER_PATH}/main -m ${modelPath} -f ${audioPath} -l ${language} -nt --print-colors false`;
    const { stdout } = await execAsync(command, { timeout: 60000 });

    const lines = stdout.split("\n");
    const textLines = lines
      .filter((line) => line.includes("[") && line.includes("]"))
      .map((line) => {
        const match = line.match(/\]\s*(.+)$/);
        return match ? match[1].trim() : "";
      })
      .filter(Boolean);

    const text = textLines.join(" ").trim();

    return {
      text: text || "Could not transcribe audio",
      language,
      confidence: 0.95,
    };
  } catch (error: any) {
    console.error("Whisper transcription error:", error.message);
    throw new Error(
      "Speech-to-text failed. Ensure Whisper.cpp is installed and configured."
    );
  }
}

export async function transcribeAudioBuffer(
  audioBuffer: Buffer,
  language: string = "en"
): Promise<TranscriptionResult> {
  const tempPath = path.join("/tmp", `audio-${Date.now()}.wav`);
  await fs.writeFile(tempPath, audioBuffer);

  try {
    const result = await transcribeAudio(tempPath, language);
    return result;
  } finally {
    await fs.unlink(tempPath).catch(() => {});
  }
}

export async function detectLanguage(audioPath: string): Promise<string> {
  const modelPath = path.join(WHISPER_PATH, "models", `ggml-${WHISPER_MODEL}.bin`);

  try {
    const command = `${WHISPER_PATH}/main -m ${modelPath} -f ${audioPath} -nt --detect-language`;
    const { stdout } = await execAsync(command, { timeout: 30000 });

    const langMatch = stdout.match(/detected language:\s*(\w+)/i);
    return langMatch ? langMatch[1].toLowerCase() : "en";
  } catch {
    return "en";
  }
}

export async function checkWhisperHealth(): Promise<boolean> {
  const mainPath = path.join(WHISPER_PATH, "main");
  const modelPath = path.join(WHISPER_PATH, "models", `ggml-${WHISPER_MODEL}.bin`);

  try {
    await Promise.all([fs.access(mainPath), fs.access(modelPath)]);
    return true;
  } catch {
    return false;
  }
}
