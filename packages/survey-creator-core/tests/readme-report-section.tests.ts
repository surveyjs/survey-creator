import { describe, expect, test } from "vitest";
import * as fs from "fs";
import * as path from "path";

// survey-creator-core's README holds the source text of the "Missing API or found a bug?" section.
// Each published package carries a copy, because npm and node_modules readers can't follow
// relative links. AGENTS.md and CONTRIBUTING.md link to the survey-creator-core copy.
const heading = "## Missing API or found a bug?";
const packagesDir = path.resolve(__dirname, "../..");
const copies = ["survey-creator-react", "survey-creator-angular", "survey-creator-vue", "survey-creator-js"];

function readSection(packageName: string): string {
  const text = fs.readFileSync(path.join(packagesDir, packageName, "README.md"), "utf8").replace(/\r\n/g, "\n");
  const start = text.indexOf(heading + "\n");
  if (start < 0) return "";
  const end = text.indexOf("\n## ", start + heading.length);
  return text.substring(start, end < 0 ? text.length : end).trim();
}

describe("README section 'Missing API or found a bug?'", () => {
  const source = readSection("survey-creator-core");
  test("survey-creator-core README has the section", () => {
    expect(source.length).toBeGreaterThan(heading.length);
  });
  // Agents in application projects read this section from node_modules, so it has to say
  // when to report (a workaround, functionality built in the app, or the agent's own
  // conclusion), what each kind of issue needs, and that the developer agrees before the
  // issue is created.
  test("section asks for reports of workarounds, app-built functionality and AI agent conclusions", () => {
    expect(source).toContain("you had to work around Survey Creator");
    expect(source).toContain("you built functionality in your application that Survey Creator could provide");
    expect(source).toContain("AI coding agent");
    expect(source).toContain("a Survey Creator bug, a missing");
    expect(source).toContain("or missing functionality");
  });
  test("section lists what a bug, an API gap and a feature request issue need", () => {
    expect(source).toContain("`[Bug]` title prefix");
    expect(source).toContain("steps to reproduce, the actual behavior and the expected behavior");
    expect(source).toContain("`[API gap]` title prefix");
    expect(source).toContain("the API you expected");
    expect(source).toContain("`[Feature request]` title prefix");
    expect(source).toContain("the scenario the");
    expect(source).toContain("generic examples");
  });
  test("section tells AI agents to ask the developer before creating the issue", () => {
    expect(source).toContain("gh issue create --repo surveyjs/survey-creator");
    expect(source).toContain("show it to the developer");
    expect(source).toContain("only after they agree");
  });
  test("section sends Form Library issues to survey-library", () => {
    expect(source).toContain("https://github.com/surveyjs/survey-library/issues");
  });
  test.each(copies)("%s README has the same text as survey-creator-core", (packageName) => {
    expect(readSection(packageName)).toBe(source);
  });
});
