export type Provider = "LM Studio" | "Ollama" | "Ollama Cloud" | "Google" | "Cerebras" | "Unsloth Desktop" | "OpenCode Zen" | "OpenCode Go" | "OpenRouter";
export type ThinkingLevel = "default" | "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";
export type Language =
  | "Auto Detect"
  | "English"
  | "Korean"
  | "Japanese"
  | "Chinese (Simplified)"
  | "Chinese (Traditional)"
  | "Spanish"
  | "French"
  | "German"
  | "Russian";

export type Theme = "light" | "dark";
export type TabId = "text" | "file" | "summary";
export type StreamTarget = TabId;
export type StreamStatus = "progress" | "output" | "done" | "error" | "cancelled";

export interface AiRequest {
  text: string;
  sourceLang?: Language;
  targetLang: Language;
  modelName: string;
  temperature: number;
  thinking: ThinkingLevel;
  provider: Provider;
  baseUrl: string;
  apiKey?: string;
  chunkSize: number;
  originalFileName?: string;
  startChunk?: number;
  existingOutput?: string;
}

export interface StreamPayload {
  taskId: string;
  target: StreamTarget;
  status: StreamStatus;
  output?: string;
  progress?: string;
  outputPath?: string;
  error?: string;
  completedChunks?: number;
}

export interface FileTranslationResult {
  output: string;
  outputPath?: string;
}

export interface DroppedTextFile {
  fileName: string;
  text: string;
}
