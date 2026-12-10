import { CreatorTester } from "../tests/creator-tester";
import { aiOf, createAICreator } from "./ai-test-helper";
import { getExpressionLintOptions } from "../src/expression-assistant/expression-check";
import { buildAIExpressionContext, estimateTokens } from "../src/plugins/ai/tools/context-builder";
import { hashExpression, resolveAddress, toAddress } from "../src/plugins/ai/tools/addressing";
import { deriveRestrictions } from "../src/plugins/ai/tools/restrictions";
import { validateExpressionWrite } from "../src/plugins/ai/tools/validation";
import { acceptProposal, AIProposalStore, createAIToolExecutor } from "../src/plugins/ai/tools/executor";

export * from "../src/property-grid/condition-survey";

function createCreator(json: any, options?: any): CreatorTester {
  const creator = createAICreator(Object.assign({ aiServiceUrl: "" }, options));
  creator.JSON = json;
  return creator;
}
const basic = {
  elements: [
    { type: "text", name: "age", inputType: "number", title: "Your age" },
    { type: "dropdown", name: "country", choices: [{ value: "us", text: "United States" }, { value: "de", text: "Germany" }] },
    { type: "text", name: "income", title: "Your annual income" },
    { type: "text", name: "householdIncome", title: "Total household income" },
    { type: "comment", name: "q" },
    { type: "paneldynamic", name: "kids", templateElements: [{ type: "text", name: "kidAge" }] },
    { type: "matrixdynamic", name: "items", columns: [{ name: "qty", cellType: "text" }] },
  ],
  calculatedValues: [{ name: "total", expression: "{age} + 1" }],
  triggers: [{ type: "complete", expression: "{age} < 10" }],
};
function setup(json: any = basic, options?: any) {
  const creator = createCreator(json, options);
  const q = creator.survey.getQuestionByName("q");
  const site = { obj: q, propertyName: "visibleIf" };
  const lintOptions = getExpressionLintOptions(creator);
  const restrictions = deriveRestrictions(creator, site);
  const store = new AIProposalStore();
  const executor = createAIToolExecutor(creator, { site, restrictions, store, lintOptions });
  return { creator, q, site, lintOptions, restrictions, store, executor };
}
const call = (name: string, args: any) => ({ id: "x", name, args });
const at = (name: string) => ({ kind: "element", name });

describe("AI tool layer: addressing (PROTOCOL sec. 5)", () => {
  test("element, template element, column, calculated value, choice, validator, trigger guard, logicItem", () => {
    const creator = createCreator(Object.assign({}, basic, { elements: basic.elements.concat([<any>{ type: "text", name: "v", validators: [{ type: "expression", expression: "{v} > 1" }] }]) }));
    const s = creator.survey;
    expect((<any>resolveAddress(s, { kind: "element", name: "AGE" })).obj).toBe(s.getQuestionByName("age"));
    const kidAge: any = resolveAddress(s, { kind: "templateElement", container: "kids", name: "kidAge" });
    expect(kidAge.ok && kidAge.obj.name).toBe("kidAge");
    expect(toAddress(kidAge.obj)).toEqual({ kind: "templateElement", container: "kids", name: "kidAge" });
    const col: any = resolveAddress(s, { kind: "column", matrix: "items", name: "qty" });
    expect(toAddress(col.obj)).toEqual({ kind: "column", matrix: "items", name: "qty" });
    expect(toAddress((<any>resolveAddress(s, { kind: "calculatedValue", name: "total" })).obj)).toEqual({ kind: "calculatedValue", name: "total" });
    expect((<any>resolveAddress(s, { kind: "choice", question: "country", value: "de" })).obj.text).toBe("Germany");
    const v: any = resolveAddress(s, { kind: "validator", owner: { kind: "element", name: "v" }, index: 0, type: "expressionvalidator" });
    expect(v.ok).toBe(true);
    expect(resolveAddress(s, { kind: "trigger", index: 0, type: "completetrigger", expressionHash: hashExpression("{age} < 10") }).ok).toBe(true);
    const wrong: any = resolveAddress(s, { kind: "trigger", index: 0, type: "completetrigger", expressionHash: "deadbeef" });
    expect(wrong.error).toBe("NOT_FOUND");
    expect(wrong.candidates).toHaveLength(1);
    const missing: any = resolveAddress(s, { kind: "element", name: "incom" });
    expect(missing.error).toBe("NOT_FOUND");
    expect(missing.candidates.map((c: any) => c.name)).toContain("income");
    expect((<any>resolveAddress(s, { kind: "logicItem", id: "element:age#visibleIf" })).error).toBe("NOT_FOUND");
  });
});

describe("AI tool layer: context and budget (PROTOCOL sec. 3)", () => {
  test("adds target address/property/currentValue/kind; small budget truncates and adds an outline", () => {
    const { creator, site } = setup();
    const ctx = buildAIExpressionContext(creator, site, {});
    expect(ctx.target.address).toEqual({ kind: "element", name: "q" });
    expect(ctx.target.propertyName).toBe("visibleIf");
    expect(ctx.target.propertyKind).toBe("condition");
    expect(ctx.target.currentValue).toBe("");
    expect(ctx.variables.map(v => v.name)).toContain("age");
    expect(ctx.outline).toBeUndefined();

    const elements: Array<any> = [];
    for (let p = 0; p < 10; p++) {
      for (let i = 0; i < 30; i++) elements.push({ type: "dropdown", name: "p" + p + "q" + i, title: "Question number " + i + " on page " + p, choices: ["a", "b", "c", "d", "e"] });
    }
    const pages = [];
    for (let p = 0; p < 10; p++) pages.push({ name: "page" + p, elements: elements.slice(p * 30, p * 30 + 30) });
    const big = createCreator({ pages });
    const target = big.survey.getQuestionByName("p5q10");
    const bigCtx = buildAIExpressionContext(big, { obj: target, propertyName: "visibleIf" }, { contextTokens: 2000 });
    expect(bigCtx.truncated.variables).toBe(true);
    expect(bigCtx.outline).toBeDefined();
    expect(estimateTokens(bigCtx)).toBeLessThanOrEqual(2100);
    // same page first
    expect(bigCtx.variables[0].page).toBe("page5");
  });
});

describe("AI tool layer: restrictions (PROTOCOL sec. 6)", () => {
  test("onPropertyGetReadOnly -> RESTRICTED; a hook cannot widen; note is kept; scope", async () => {
    const ro = setup(basic);
    ro.creator.onPropertyGetReadOnly.add((_, o) => { if (o.property.name === "visibleIf") o.readOnly = true; });
    const r1 = deriveRestrictions(ro.creator, ro.site);
    expect(r1.readOnly).toBe(true);
    expect(r1.writableProperties).toEqual([]);
    const exec = createAIToolExecutor(ro.creator, { site: ro.site, restrictions: r1, store: ro.store, lintOptions: ro.lintOptions });
    const res: any = await exec.execute(call("set_property", { address: at("q"), property: "visibleIf", value: "{age} > 1" }), <any>{});
    expect(res.error).toBe("RESTRICTED");
    expect(res.message).not.toContain("onPropertyGetReadOnly");

    const hooked = setup(basic);
    aiOf(hooked.creator).onRequestRestrictions.add((_, o) => {
      o.restrictions.writableProperties.push("enableIf");
      o.restrictions.allowedOperations.push("addElement");
      o.restrictions.note = "Only visibility may be changed.";
    });
    const r2 = deriveRestrictions(hooked.creator, hooked.site);
    expect(r2.writableProperties).toEqual(["visibleIf"]);
    expect(r2.allowedOperations).toEqual(["setProperty", "select"]);
    expect(r2.note).toBe("Only visibility may be changed.");

    const s = setup();
    const outside: any = await s.executor.execute(call("set_property", { address: at("q"), property: "enableIf", value: "{age} > 1" }), <any>{});
    expect(outside.error).toBe("RESTRICTED");
    const other: any = await s.executor.execute(call("set_property", { address: at("age"), property: "visibleIf", value: "{age} > 1" }), <any>{});
    expect(other.error).toBe("RESTRICTED");
  });
  test("onElementAllowOperations allowEdit = false -> read-only", () => {
    const s = setup();
    s.creator.onElementAllowOperations.add((_, o) => { o.allowEdit = false; });
    expect(deriveRestrictions(s.creator, s.site).readOnly).toBe(true);
  });
});

describe("AI tool layer: validation and tools (PROTOCOL sec. 4)", () => {
  test("syntax error, lint error, ok; a pre-existing unrelated error is not reported", () => {
    const { creator, q, lintOptions } = setup(Object.assign({}, basic, { elements: basic.elements.concat([<any>{ type: "text", name: "broken", visibleIf: "{nosuchquestion} = 1" }]) }));
    const syntax = validateExpressionWrite(creator, q, "visibleIf", "{age} >= ", lintOptions).result;
    expect(syntax.ok).toBe(false);
    expect(syntax.stage).toBe("syntax");
    const lint = validateExpressionWrite(creator, q, "visibleIf", "{nosuch} = 1", lintOptions).result;
    expect(lint.ok).toBe(false);
    expect(lint.stage).toBe("lint");
    expect(lint.findings.some(f => f.severity === "error")).toBe(true);
    const good = validateExpressionWrite(creator, q, "visibleIf", "{age} >= 18", lintOptions).result;
    expect(good.ok).toBe(true);
    expect(good.findings.filter(f => f.message.indexOf("nosuchquestion") > -1)).toHaveLength(0);
  });
  test("set_property stages without touching the survey or the undo stack; read tools never mutate", async () => {
    const { creator, executor, store } = setup();
    const before = JSON.stringify(creator.JSON);
    const canUndo = creator.undoRedoManager.canUndo();
    const res: any = await executor.execute(call("set_property", { address: at("q"), property: "visibleIf", value: "{age} >= 18" }), <any>{});
    expect(res.ok).toBe(true);
    expect(res.data.staged).toBe(true);
    expect(res.data.validation.ok).toBe(true);
    expect(store.latest.value).toBe("{age} >= 18");
    const reads = [
      call("get_outline", { budget: 1000 }), call("get_element", { address: at("country") }), call("search_elements", { query: "income" }),
      call("list_questions", { filter: { hasChoices: true } }), call("get_property_schema", { type: "text", property: "visibleIf" }),
      call("get_expression_context", { address: at("kidAge"), property: "visibleIf" }),
    ];
    for (const c of reads) {
      const r: any = await executor.execute(c, <any>{});
      expect({ name: c.name, ok: r.ok, r: r.ok ? undefined : r }).toEqual({ name: c.name, ok: true, r: undefined });
    }
    const search: any = await executor.execute(call("search_elements", { query: "income" }), <any>{});
    expect(search.data.map((x: any) => x.name).slice(0, 2).sort()).toEqual(["householdIncome", "income"]);
    const el: any = await executor.execute(call("get_element", { address: at("country") }), <any>{});
    expect(el.data.properties.choices).toEqual([{ value: "us", text: "United States" }, { value: "de", text: "Germany" }]);
    expect(JSON.stringify(creator.JSON)).toBe(before);
    expect(creator.undoRedoManager.canUndo()).toBe(canUndo);
    // the arguments' schema is the AI server's: it drops a call that breaks it before the call reaches the client
    const extra: any = await executor.execute(call("get_element", { address: at("country"), extra: 1 }), <any>{});
    expect(extra.ok).toBe(true);
    const serverTool: any = await executor.execute(call("load_instructions", { name: "x" }), <any>{});
    expect(serverTool.error).toBe("INVALID_ARGS");
  });
  test("get_property_schema without property: a type's properties from the metadata, nested object classes, unknown types", async () => {
    const { executor } = setup();
    const get = async (type: string) => <any>(await executor.execute(call("get_property_schema", { type }), <any>{}));
    const prop = (r: any, name: string) => r.data.properties.filter((p: any) => p.name === name)[0];
    let r = await get("text");
    expect(r.ok).toBe(true);
    expect(r.data.baseTypes).toContain("question");
    expect(r.data.note).toContain("get_property_schema({type: \"question\"})");
    expect(prop(r, "maskType").choices).toEqual(expect.arrayContaining(["none", "pattern", "currency"]));
    expect(prop(r, "maskSettings").objectClass).toBe("masksettings");
    expect(prop(r, "maskSettings").subclasses).toEqual(expect.arrayContaining(["patternmask", "currencymask"]));
    expect(prop(r, "inputType").default).toBe("text");
    expect(prop(r, "visibleIf")).toBeUndefined();
    r = await get("matrixdynamic");
    expect(prop(r, "columns").itemClass).toBe("matrixdropdowncolumn");
    expect(r.data.properties.filter((p: any) => p.name === "detailElements" && !!p.itemClass)).toEqual([]);
    r = await get("matrixdropdowncolumn");
    expect(prop(r, "totalType").choices).toEqual(expect.arrayContaining(["sum", "avg"]));
    expect(r.data.dynamicProperties).toContain("question type in its cellType");
    r = await get("patternmask");
    expect(r.data.properties.map((p: any) => p.name)).toEqual(expect.arrayContaining(["pattern", "saveMaskedValue"]));
    r = await get("question");
    expect(prop(r, "visibleIf").type).toBe("condition");
    r = await get("ratingg");
    expect(r.error).toBe("NOT_FOUND");
    r = await get("mask");
    expect(r.message).toContain("patternmask");
  });
  test("acceptProposal: stale when the target changed; one undo step otherwise", () => {
    const { creator, q } = setup();
    const proposal: any = { value: "{age} >= 18", validation: { ok: true } };
    q.visibleIf = "{age} > 1";
    expect(acceptProposal(proposal, v => { q.visibleIf = v; }, () => q.visibleIf, "")).toBe("stale");
    const snapshot = q.visibleIf;
    expect(acceptProposal(proposal, v => { q.visibleIf = v; }, () => q.visibleIf, snapshot)).toBe("applied");
    expect(q.visibleIf).toBe("{age} >= 18");
    creator.undo();
    expect(q.visibleIf).toBe("{age} > 1");
  });
});
