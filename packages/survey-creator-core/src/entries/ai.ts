// Public surface of the AI assistant plugin, shipped as its own bundle (like collaboration): a creator without
// the plugin carries no AI code.
export * from "../plugins/ai";

import { checkLibraryVersion } from "survey-core";
export let Version: string;
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
Version = `${process.env.VERSION}`;
checkLibraryVersion(Version, "survey-creator-core-ai");
