// The public surface of "survey-creator-core/ai/prompts": the texts and tool schemas of Survey Creator's AI assistant,
// data only. An AI server (survey-ai-server) and a creator that builds the prompts itself (CreatorAIPlugin({ prompts }))
// import it next to survey-core/ai/prompts: prompts: [surveyCorePrompts, creatorPrompts]. It imports no Survey Creator
// code, so an AI server loads it in Node; a creator whose prompts the AI server builds loads none of it.
export { creatorPrompts } from "../../plugins/ai/prompts/creator-prompts";

import { checkLibraryVersion } from "survey-core";
export let Version: string;
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
Version = `${process.env.VERSION}`;
checkLibraryVersion(Version, "survey-creator-core-ai-prompts");
