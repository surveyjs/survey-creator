import { editorLocalization } from "survey-creator-core";
import { CreatorAIPlugin, getAIString, registerAIStrings } from "survey-creator-core/ai";
import { CreatorTester } from "../tests/creator-tester";

// P7 acceptance 8: the AI plugin's strings live outside the creator's table
describe("AI plugin strings", () => {
  afterEach(() => { editorLocalization.currentLocale = ""; });

  test("a registered fake locale changes the chat title; a missing key falls back to English", () => {
    const creator = new CreatorTester();
    const ai = new CreatorAIPlugin(creator, { serviceUrl: "http://ai.test/ai" });
    expect(ai.panel.title).toBe("AI Assistant");
    registerAIStrings("xx", { chatTitle: "XX Assistent" });
    editorLocalization.currentLocale = "xx";
    expect(ai.panel.title).toBe("XX Assistent");
    // not in the "xx" table: English
    expect(getAIString("send")).toBe("Send");
    expect(getAIString("aiex.send")).toBe("Send");
    // a key of the released expression assistant stays in the creator's table and is found through it
    expect(getAIString("title")).toBe(editorLocalization.getString("aiex.title"));
    ai.dispose();
  });
  test("the PROTO keys are gone from the creator's table", () => {
    expect(editorLocalization.getString("aiex.chatTitle")).toBe("chatTitle");
  });
});
