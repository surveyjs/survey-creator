import { CreatorDomHelper } from "../src/dom-helper";

test("openFileDialog passes the chosen file to the callback of the latest call", () => {
  const log: Array<string> = [];
  CreatorDomHelper.openFileDialog((file: File) => log.push("json:" + file.name), ".json");
  CreatorDomHelper.openFileDialog((file: File) => log.push("csv:" + file.name), ".csv");

  const input: HTMLInputElement = CreatorDomHelper["inputFileElement"];
  expect(input.accept).toBe(".csv");
  Object.defineProperty(input, "files", { value: [new File(["a,b"], "translations.csv")], configurable: true });
  input.dispatchEvent(new Event("change"));

  expect(log).toStrictEqual(["csv:translations.csv"]);
});
