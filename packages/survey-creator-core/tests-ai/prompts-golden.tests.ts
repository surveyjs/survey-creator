import * as fs from "fs";
import * as path from "path";
import { mergeAIPrompts, prepareAIStep, runAIStep } from "survey-core/ai";
import type { AIPrompt } from "survey-core/ai";
import { surveyCorePrompts } from "survey-core/ai/prompts";
import { creatorPrompts } from "survey-creator-core/ai/prompts";

// First captured from survey-ai-server at stage 3 (HEAD 9fa9522), whose Survey Creator prompts survey-creator-core/ai/prompts
// took over; since the skills (a loaded skill brings its tools) the prompts of this bundle: the same request gets the
// same system prompt, messages and tools at every model call, byte for byte. A deliberate change of the prompts
// rewrites the fixture: UPDATE_GOLDEN=1 npx vitest run --project ai tests-ai/prompts-golden.tests.ts, then review its diff.
const goldenFile = path.resolve(__dirname, "fixtures/creator-steps.golden.json");
const golden = JSON.parse(fs.readFileSync(goldenFile, "utf8"));
const update = !!process.env.UPDATE_GOLDEN;

describe("survey-creator-core/ai/prompts builds the prompts of the stage-3 AI server", () => {
  test("every model call of each captured step", async () => {
    const set = mergeAIPrompts([surveyCorePrompts, creatorPrompts]);
    expect(golden.steps.map((s: any) => s.request.contextType + ":" + s.prompts.length), "#0")
      .toEqual(["expression:2", "property:1", "element:1", "survey:1", "survey:2"]);
    for (let i = 0; i < golden.steps.length; i++) {
      const step = golden.steps[i];
      const prepared = prepareAIStep(set, step.request);
      expect(prepared.error, "#error " + i).toBeUndefined();
      const prompts: Array<AIPrompt> = [];
      await runAIStep(prepared.plan, step.request, async (prompt: AIPrompt) => {
        prompts.push(prompt);
        return { toolCalls: step.answers[Math.min(prompts.length - 1, step.answers.length - 1)] };
      }, { signal: new AbortController().signal });
      if (update) step.prompts = JSON.parse(JSON.stringify(prompts));
      expect(prompts.length, "#count " + i).toBe(step.prompts.length);
      prompts.forEach((p, k) => {
        expect(p.system, "#system " + i + "." + k).toBe(step.prompts[k].system);
        expect(p.messages, "#messages " + i + "." + k).toEqual(step.prompts[k].messages);
        expect(p.tools, "#tools " + i + "." + k).toEqual(step.prompts[k].tools);
      });
    }
    if (update) fs.writeFileSync(goldenFile, JSON.stringify(golden, null, 2) + "\n");
  });
});
