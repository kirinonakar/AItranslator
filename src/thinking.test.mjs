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

test("Google aliases are not clamped by name", () => {
  assert.deepEqual(parameters("Google", "gemini-pro-latest", "xhigh"), { reasoning_effort: "xhigh" });
});

test("Cerebras uses reasoning_effort", () => {
  assert.deepEqual(parameters("Cerebras", "gemma-4-31b", "high"), { reasoning_effort: "high" });
});

test("Cerebras Gemma maps minimal to none", () => {
  assert.deepEqual(parameters("Cerebras", "gemma-4-31b", "minimal"), { reasoning_effort: "none" });
});

test("Ollama uses reasoning_effort", () => {
  assert.deepEqual(parameters("Ollama", "gpt-oss:20b", "high"), { reasoning_effort: "high" });
});

test("Ollama Gemma maps minimal to none", () => {
  assert.deepEqual(parameters("Ollama", "gemma4:31b", "minimal"), { reasoning_effort: "none" });
});

test("Unsloth Gemma uses enable_thinking", () => {
  assert.deepEqual(parameters("Unsloth Desktop", "gemma-4-26b-a4b-it", "minimal"), { enable_thinking: false });
});

test("Unsloth graded model keeps minimal", () => {
  assert.deepEqual(parameters("Unsloth Desktop", "qwen3", "minimal"), { reasoning_effort: "minimal" });
});

test("OpenRouter uses nested reasoning.effort", () => {
  assert.deepEqual(parameters("OpenRouter", "openrouter/free", "high"), { reasoning: { effort: "high" } });
});

test("OpenCode preserves max", () => {
  assert.deepEqual(parameters("OpenCode Go", "deepseek-v4-pro", "max"), { reasoning_effort: "max" });
});

test("non-reasoning local model omits parameters", () => {
  assert.deepEqual(parameters("Ollama", "llama3.2", "high"), {});
});

test("transformed level is reported for the UI", () => {
  const result = resolveThinking("Google", "gemma-4-31b-it", "low");
  assert.equal(result.applied, "minimal");
  assert.equal(result.transformed, true);
});
