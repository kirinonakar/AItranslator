import type { Language, Provider, ThinkingLevel } from "./types";

export const DEFAULT_BASE_URL = "http://localhost:1234/v1";
export const DEFAULT_LM_API_KEY = "lm-studio";
export const OLLAMA_BASE_URL = "http://localhost:11434/v1";
export const DEFAULT_OLLAMA_API_KEY = "ollama";

export const GOOGLE_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/";
export const GOOGLE_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-flash-latest",
  "gemini-pro-latest",
  "gemma-4-26b-a4b-it",
  "gemma-4-31b-it",
];
export const DEFAULT_GOOGLE_MODEL = "gemini-flash-lite-latest";

export const LM_STUDIO_MODELS = [
  "google/gemma-4-e4b",
  "unsloth/gemma-4-26b-a4b-it",
  "translategemma-12b-it",
];

export const OLLAMA_MODELS = [
  "llama3.2",
  "gemma3",
  "qwen3",
  "gpt-oss:20b",
];
export const DEFAULT_OLLAMA_MODEL = "llama3.2";

export const OLLAMA_CLOUD_BASE_URL = "https://ollama.com/v1";
export const OLLAMA_CLOUD_MODELS = [
  "gemma4:31b",
  "gpt-oss:120b",
  "gpt-oss:20b",
  "gemma3:27b",
];
export const DEFAULT_OLLAMA_CLOUD_MODEL = "gemma4:31b";

export const CEREBRAS_BASE_URL = "https://api.cerebras.ai/v1";
export const CEREBRAS_MODELS = [
  "gemma-4-31b",
  "gpt-oss-120b",
  "zai-glm-4.7",
];
export const DEFAULT_CEREBRAS_MODEL = "gemma-4-31b";

export const UNSLOTH_DESKTOP_BASE_URL = "http://localhost:8888/v1";
export const UNSLOTH_DESKTOP_MODELS = ["default"];
export const DEFAULT_UNSLOTH_DESKTOP_MODEL = "default";

export const OPENCODE_ZEN_BASE_URL = "https://opencode.ai/zen/v1";
export const OPENCODE_ZEN_MODELS = [
  "glm-5",
  "kimi-k2.5",
  "minimax-m2.5",
  "deepseek-v4-flash",
  "qwen3-coder",
  "big-pickle",
];
export const DEFAULT_OPENCODE_ZEN_MODEL = "glm-5";

export const OPENCODE_GO_BASE_URL = "https://opencode.ai/zen/go/v1";
export const OPENCODE_GO_MODELS = [
  "glm-5",
  "kimi-k2.5",
  "kimi-k2.6",
  "deepseek-v4-flash",
  "deepseek-v4-pro",
  "mimo-v2.5",
];
export const DEFAULT_OPENCODE_GO_MODEL = "glm-5";

export const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
export const DEFAULT_OPENROUTER_MODEL = "openrouter/free";
export const OPENROUTER_MODELS = [DEFAULT_OPENROUTER_MODEL];

export const THINKING_LEVELS: ThinkingLevel[] = ["default", "none", "minimal", "low", "medium", "high", "xhigh", "max"];

export const PROVIDERS: Provider[] = [
  "LM Studio",
  "Ollama",
  "Ollama Cloud",
  "Google",
  "Cerebras",
  "Unsloth Desktop",
  "OpenCode Zen",
  "OpenCode Go",
  "OpenRouter",
];

export const SOURCE_LANGUAGES: Language[] = [
  "Auto Detect",
  "English",
  "Korean",
  "Japanese",
  "Chinese (Simplified)",
  "Chinese (Traditional)",
  "Spanish",
  "French",
  "German",
  "Russian",
];

export const TARGET_LANGUAGES: Language[] = [
  "English",
  "Korean",
  "Japanese",
  "Chinese (Simplified)",
  "Chinese (Traditional)",
  "Spanish",
  "French",
  "German",
  "Russian",
];

export const SUPPORTED_FILE_TYPES = ".txt,.md,.py,.js,.html,.json,.csv";
