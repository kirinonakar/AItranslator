import assert from "node:assert/strict";
import test from "node:test";
import { resolveThinking } from "./thinking.ts";

const parameters = (provider, model, level) => resolveThinking(provider, model, level).parameters;

test("Google Gemma 4 keeps minimal", () => {
  assert.deepEqual(parameters("Google", "gemma-4-31b-it", "minimal"), { reasoning_effort: "minimal" });
});

test("Google Gemini 4 Hydrogen keeps xhigh", () => {
  assert.deepEqual(parameters("Google", "gemini-4-hydrogen", "xhigh"), { reasoning_effort: "xhigh" });
});

test("Google Gemini 3.1 Pro keeps medium", () => {
  assert.deepEqual(parameters("Google", "gemini-3.1-pro", "medium"), { reasoning_effort: "medium" });
});

test("Google Gemini 2.5 Flash keeps none", () => {
  assert.deepEqual(parameters("Google", "gemini-2.5-flash", "none"), { reasoning_effort: "none" });
});

test("Google Gemini 2.5 Pro maps none to minimal", () => {
  assert.deepEqual(parameters("Google", "gemini-2.5-pro", "none"), { reasoning_effort: "minimal" });
});

test("Google aliases avoid unsupported xhigh and max", () => {
  assert.deepEqual(parameters("Google", "gemini-pro-latest", "xhigh"), { reasoning_effort: "high" });
  assert.deepEqual(parameters("Google", "gemini-pro-latest", "max"), { reasoning_effort: "high" });
  assert.deepEqual(parameters("Google", "gemini-flash-latest", "xhigh"), { reasoning_effort: "high" });
  assert.deepEqual(parameters("Google", "gemini-flash-lite-latest", "max"), { reasoning_effort: "high" });
});

test("Google aliases keep medium", () => {
  assert.deepEqual(parameters("Google", "gemini-pro-latest", "medium"), { reasoning_effort: "medium" });
});

test("Cerebras uses reasoning_effort", () => {
  assert.deepEqual(parameters("Cerebras", "gemma-4-31b", "high"), { reasoning_effort: "high" });
});

test("Cerebras Gemma maps minimal to none", () => {
  assert.deepEqual(parameters("Cerebras", "gemma-4-31b", "minimal"), { reasoning_effort: "none" });
});

test("Cerebras GLM 4.7 keeps none", () => {
  assert.deepEqual(parameters("Cerebras", "zai-glm-4.7", "none"), { reasoning_effort: "none" });
  assert.deepEqual(parameters("Cerebras", "zai-glm-4.7", "max"), { reasoning_effort: "high" });
});

test("Cerebras GLM 5.3 preserves max", () => {
  assert.deepEqual(parameters("Cerebras", "zai-glm-5.3-flash", "max"), { reasoning_effort: "max" });
  assert.deepEqual(parameters("Cerebras", "zai-glm-5.3-flash", "none"), { reasoning_effort: "low" });
});

test("Cerebras Kimi K3 does not receive medium", () => {
  assert.deepEqual(parameters("Cerebras", "kimi-k3", "medium"), { reasoning_effort: "low" });
  assert.deepEqual(parameters("Cerebras", "kimi-k3", "max"), { reasoning_effort: "max" });
});

test("Cerebras Kimi K3.1 Pro keeps medium", () => {
  assert.deepEqual(parameters("Cerebras", "kimi-k3.1-pro", "medium"), { reasoning_effort: "medium" });
});

test("Cerebras Kimi K2.7 Code omits reasoning_effort", () => {
  assert.deepEqual(parameters("Cerebras", "kimi-k2.7-code", "high"), {});
});

test("Ollama uses reasoning_effort", () => {
  assert.deepEqual(parameters("Ollama", "gpt-oss:20b", "high"), { reasoning_effort: "high" });
});

test("Ollama Gemma maps minimal to none", () => {
  assert.deepEqual(parameters("Ollama", "gemma4:31b", "minimal"), { reasoning_effort: "none" });
});

test("Ollama Gemma keeps low enabled", () => {
  assert.deepEqual(parameters("Ollama", "gemma4:31b", "low"), { reasoning_effort: "low" });
  assert.deepEqual(parameters("Ollama Cloud", "gemma4:31b", "medium"), { reasoning_effort: "medium" });
});

test("Mistral reasoning models are not filtered", () => {
  assert.deepEqual(parameters("Ollama", "mistral-medium-3.5", "high"), { reasoning_effort: "high" });
});

test("Unsloth Gemma uses enable_thinking", () => {
  assert.deepEqual(parameters("Unsloth Desktop", "gemma-4-26b-a4b-it", "minimal"), { enable_thinking: false });
});

test("Unsloth graded model keeps minimal", () => {
  assert.deepEqual(parameters("Unsloth Desktop", "qwen3", "minimal"), { reasoning_effort: "minimal" });
});

test("Unsloth GPT-OSS clamps xhigh and max", () => {
  assert.deepEqual(parameters("Unsloth Desktop", "gpt-oss-20b", "max"), { reasoning_effort: "high" });
  assert.deepEqual(parameters("Unsloth Desktop", "gpt-oss-20b", "xhigh"), { reasoning_effort: "high" });
});

test("OpenRouter uses nested reasoning.effort", () => {
  assert.deepEqual(parameters("OpenRouter", "openrouter/free", "high"), { reasoning: { effort: "high" } });
});

test("OpenCode DeepSeek disables thinking", () => {
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "none"), { thinking: { type: "disabled" } });
  assert.deepEqual(parameters("OpenCode Zen", "deepseek-v4-flash", "none"), { thinking: { type: "disabled" } });
});

test("OpenCode DeepSeek maps reasoning levels", () => {
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "minimal"), {
    thinking: { type: "enabled" },
    reasoning_effort: "low",
  });
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "low"), {
    thinking: { type: "enabled" },
    reasoning_effort: "low",
  });
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "medium"), {
    thinking: { type: "enabled" },
    reasoning_effort: "high",
  });
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "high"), {
    thinking: { type: "enabled" },
    reasoning_effort: "high",
  });
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "xhigh"), {
    thinking: { type: "enabled" },
    reasoning_effort: "high",
  });
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "max"), {
    thinking: { type: "enabled" },
    reasoning_effort: "max",
  });
});

test("OpenCode non-DeepSeek keeps reasoning_effort", () => {
  assert.deepEqual(parameters("OpenCode Go", "glm-5", "max"), { reasoning_effort: "max" });
});

test("DeepSeek formats stay provider-specific", () => {
  assert.deepEqual(parameters("OpenRouter", "deepseek/deepseek-v4", "none"), { reasoning: { effort: "none" } });
  assert.deepEqual(parameters("Ollama", "deepseek-v4", "none"), { reasoning_effort: "none" });
});

test("non-reasoning local model omits parameters", () => {
  assert.deepEqual(parameters("Ollama", "llama3.2", "high"), {});
});

test("transformed level is reported for the UI", () => {
  const result = resolveThinking("Google", "gemma-4-31b-it", "low");
  assert.equal(result.applied, "minimal");
  assert.equal(result.transformed, true);
});
