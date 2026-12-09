import type { Provider, ThinkingLevel } from "./types";

type Effort = Exclude<ThinkingLevel, "default">;

interface ProviderThinking {
  parameters: Record<string, unknown>;
  field: string;
  applied: string;
  transformed: boolean;
}

export interface ResolvedThinking {
  parameters: Record<string, unknown>;
  field?: string;
  applied?: string;
  transformed: boolean;
  description: string;
}

const EFFORT_LEVELS: Effort[] = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];

const GOOGLE_GEMMA_LEVELS: Effort[] = ["minimal", "high"];
const GOOGLE_GEMINI_4_HYDROGEN_NEON_LEVELS: Effort[] = ["low", "medium", "high", "xhigh"];
const GOOGLE_GEMINI_4_CARBON_ARGON_LEVELS: Effort[] = ["low", "medium", "high"];
const GOOGLE_GEMINI_3_8_FLASH_LEVELS: Effort[] = ["low", "medium", "high"];
const GOOGLE_GEMINI_3_6_FLASH_LEVELS: Effort[] = ["minimal", "low", "medium", "high"];
const GOOGLE_GEMINI_3_1_PRO_LEVELS: Effort[] = ["low", "medium", "high"];
const GOOGLE_GEMINI_3_PRO_LEVELS: Effort[] = ["low", "high"];
const GOOGLE_GEMINI_2_5_FLASH_LEVELS: Effort[] = ["none", "minimal", "low", "medium", "high"];
const GOOGLE_GEMINI_2_5_PRO_LEVELS: Effort[] = ["minimal", "low", "medium", "high"];

const CEREBRAS_GEMMA_LEVELS: Effort[] = ["none", "low", "medium", "high"];
const CEREBRAS_GPT_OSS_LEVELS: Effort[] = ["low", "medium", "high"];
const CEREBRAS_QWEN_LEVELS: Effort[] = ["none", "low", "medium", "high"];
const CEREBRAS_GLM_LEVELS: Effort[] = ["low", "high", "max"];
const CEREBRAS_KIMI_LEVELS: Effort[] = ["low", "medium", "high", "max"];

const OLLAMA_GEMMA_LEVELS: Effort[] = ["none", "high"];
const OLLAMA_GPT_OSS_LEVELS: Effort[] = ["low", "medium", "high"];

const NON_REASONING_PATTERNS = [
  "llama3.2",
  "llama-3.2",
  "llama3.1",
  "llama-3.1",
  "llama3",
  "llama-3",
  "gemma3",
  "gemma-3",
  "gemma2",
  "gemma-2",
  "gemma:2",
  "gemma:3",
  "mistral",
  "phi3",
  "phi-3",
  "phi4",
  "phi-4",
  "qwen2.5",
  "qwen-2.5",
  "translategemma",
];

export const normalizeThinkingLevel = (value: string | null | undefined): ThinkingLevel => {
  const normalized = (value ?? "").trim().toLowerCase();
  if (normalized === "disabled") return "none";
  if (normalized === "default") return "default";
  return EFFORT_LEVELS.includes(normalized as Effort) ? (normalized as Effort) : "default";
};

const thinkingRank = (level: Effort) => EFFORT_LEVELS.indexOf(level);

const nearestSupportedLevel = (level: Effort, supported: Effort[]): Effort => {
  let best = supported[0];
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const candidate of supported) {
    const distance = Math.abs(thinkingRank(candidate) - thinkingRank(level));
    if (distance < bestDistance || (distance === bestDistance && thinkingRank(candidate) < thinkingRank(best))) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
};

const resolveSupportedLevel = (level: Effort, supported: Effort[], minimalMapsToNone = false): Effort => {
  if (supported.includes(level)) return level;

  if (level === "minimal") {
    if (minimalMapsToNone && supported.includes("none")) return "none";
    if (supported.includes("low")) return "low";
    if (supported.includes("minimal")) return "minimal";
  }

  if (level === "none") {
    return supported.reduce(
      (lowest, candidate) => (thinkingRank(candidate) < thinkingRank(lowest) ? candidate : lowest),
      supported[0],
    );
  }

  return nearestSupportedLevel(level, supported);
};

const googleSupportedLevels = (modelName: string): Effort[] | undefined => {
  const model = modelName.toLowerCase();
  if (model.includes("gemma")) return GOOGLE_GEMMA_LEVELS;
  if (model.includes("hydrogen") || model.includes("neon")) return GOOGLE_GEMINI_4_HYDROGEN_NEON_LEVELS;
  if (model.includes("carbon") || model.includes("argon")) return GOOGLE_GEMINI_4_CARBON_ARGON_LEVELS;
  if (model.includes("3.8-flash")) return GOOGLE_GEMINI_3_8_FLASH_LEVELS;
  if (model.includes("3.6-flash")) return GOOGLE_GEMINI_3_6_FLASH_LEVELS;
  if (model.includes("3.1-pro")) return GOOGLE_GEMINI_3_1_PRO_LEVELS;
  if (model.includes("gemini-3-pro")) return GOOGLE_GEMINI_3_PRO_LEVELS;
  if (model.includes("2.5-flash")) return GOOGLE_GEMINI_2_5_FLASH_LEVELS;
  if (model.includes("2.5-pro")) return GOOGLE_GEMINI_2_5_PRO_LEVELS;
  return undefined;
};

const googleReasoningEffort = (level: Effort, modelName: string): Effort => {
  const supported = googleSupportedLevels(modelName);
  if (supported) return resolveSupportedLevel(level, supported);

  // Aliases such as gemini-pro-latest can point at different models over time.
  // Preserve the requested level instead of guessing from the alias name.
  return level === "none" ? "minimal" : level;
};

const cerebrasSupportedLevels = (modelName: string): Effort[] | undefined => {
  const model = modelName.toLowerCase();
  if (model.includes("gemma")) return CEREBRAS_GEMMA_LEVELS;
  if (model.includes("gpt-oss")) return CEREBRAS_GPT_OSS_LEVELS;
  if (model.includes("qwen")) return CEREBRAS_QWEN_LEVELS;
  if (model.includes("glm")) return CEREBRAS_GLM_LEVELS;
  if (model.includes("kimi")) return CEREBRAS_KIMI_LEVELS;
  return undefined;
};

const cerebrasReasoningEffort = (level: Effort, modelName: string): Effort => {
  const supported = cerebrasSupportedLevels(modelName);
  return supported ? resolveSupportedLevel(level, supported, modelName.toLowerCase().includes("gemma")) : level;
};

const ollamaSupportedLevels = (modelName: string): Effort[] | undefined => {
  const model = modelName.toLowerCase();
  if (model.includes("gemma4") || model.includes("gemma-4") || model.includes("gemma_4")) return OLLAMA_GEMMA_LEVELS;
  if (model.includes("gpt-oss")) return OLLAMA_GPT_OSS_LEVELS;
  return undefined;
};

const ollamaReasoningEffort = (level: Effort, modelName: string): Effort => {
  const supported = ollamaSupportedLevels(modelName);
  return supported ? resolveSupportedLevel(level, supported, modelName.toLowerCase().includes("gemma")) : level;
};

const isLikelyNonReasoningModel = (modelName: string) => {
  const model = modelName.toLowerCase();
  return NON_REASONING_PATTERNS.some((pattern) => model.includes(pattern));
};

const unslothThinking = (level: Effort, modelName: string): ProviderThinking => {
  const onOffModel = modelName.toLowerCase().includes("gemma");
  if (level === "none" || (onOffModel && level === "minimal")) {
    return {
      parameters: { enable_thinking: false },
      field: "enable_thinking",
      applied: "false",
      transformed: level !== "none",
    };
  }
  if (onOffModel) {
    return {
      parameters: { enable_thinking: true },
      field: "enable_thinking",
      applied: "true",
      transformed: level !== "high",
    };
  }
  return {
    parameters: { reasoning_effort: level },
    field: "reasoning_effort",
    applied: level,
    transformed: false,
  };
};

const describeThinking = (field: string, applied: string, requested: Effort, transformed: boolean) =>
  transformed ? `${field}: ${applied} (from ${requested})` : `${field}: ${applied}`;

export const resolveThinking = (provider: Provider, modelName: string, thinking: ThinkingLevel): ResolvedThinking => {
  const level = normalizeThinkingLevel(thinking);
  if (level === "default") {
    return { parameters: {}, transformed: false, description: "Not sent (provider default)" };
  }

  if (provider === "OpenRouter") {
    return {
      parameters: { reasoning: { effort: level } },
      field: "reasoning.effort",
      applied: level,
      transformed: false,
      description: `reasoning.effort: ${level}`,
    };
  }

  if (provider === "Google") {
    const effort = googleReasoningEffort(level, modelName);
    return {
      parameters: { reasoning_effort: effort },
      field: "reasoning_effort",
      applied: effort,
      transformed: effort !== level,
      description: describeThinking("reasoning_effort", effort, level, effort !== level),
    };
  }

  if (provider === "Unsloth Desktop") {
    const result = unslothThinking(level, modelName);
    return {
      ...result,
      description: describeThinking(result.field, result.applied, level, result.transformed),
    };
  }

  if (
    (provider === "LM Studio" || provider === "Ollama" || provider === "Ollama Cloud") &&
    isLikelyNonReasoningModel(modelName)
  ) {
    return { parameters: {}, transformed: false, description: "Not sent (non-reasoning model)" };
  }

  let effort = level;
  if (provider === "Cerebras") {
    effort = cerebrasReasoningEffort(level, modelName);
  } else if (provider === "Ollama" || provider === "Ollama Cloud") {
    effort = ollamaReasoningEffort(level, modelName);
  }

  return {
    parameters: { reasoning_effort: effort },
    field: "reasoning_effort",
    applied: effort,
    transformed: effort !== level,
    description: describeThinking("reasoning_effort", effort, level, effort !== level),
  };
};
