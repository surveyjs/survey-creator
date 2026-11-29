import { CreatorTester } from "../tests/creator-tester";
import { CreatorAIPlugin, getCreatorAIPlugin } from "../src/plugins/ai/ai-plugin";

// PROTO 2 tests built the creator with aiServiceUrl / aiEnabled / aiContextTokens: these now go to the plugin.
export function createAICreator(options: any = {}): CreatorTester {
  const { aiServiceUrl, aiEnabled, aiContextTokens, ...rest } = options || {};
  const creator = new CreatorTester(rest);
  if (aiServiceUrl !== undefined)new CreatorAIPlugin(creator, { serviceUrl: aiServiceUrl, enabled: aiEnabled, contextTokens: aiContextTokens });
  return creator;
}
export function aiOf(creator: any): CreatorAIPlugin {
  return getCreatorAIPlugin(creator);
}
