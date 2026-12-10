import type { IAIContextTarget } from "./ai-contexts";

// The text members of a context definition (instructions, placeholder): a string or a function of the target.
// A module of its own: the chat reads them, and the registry (ai-contexts.ts) imports the chat's example builders.
export const aiMaxInstructionsLength = 2000;

export function getAIContextText(value: string | ((target: IAIContextTarget) => string), target: IAIContextTarget, max?: number): string {
  const text = typeof value === "function" ? value(target) : value;
  if (typeof text !== "string" || !text) return undefined;
  return max > 0 && text.length > max ? text.substring(0, max) : text;
}
