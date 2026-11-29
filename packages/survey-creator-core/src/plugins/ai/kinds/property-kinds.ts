import {
  Base, Helpers, ItemValue, JsonObject, JsonObjectProperty, MatrixDropdownColumn, Question, Serializer, SurveyModel,
  surveyLocalization,
} from "survey-core";
import { SurveyCreatorModel, getExpressionLintOptions, SurveyLogicItem, SurveyLogicType, SurveyLogicTypes } from "survey-creator-core";
import { AIPreviewRow, AIPropertyKind, AISampleResult, AIValidationFinding } from "../protocol/types";
import { getAllQuestionsDeep } from "../tools/addressing";
import { getAIPlugin } from "../ai-plugin-host";
import { parseExpressionError, validateExpressionWrite } from "../tools/validation";

// PROTO: the property kinds of the "property" context. A kind knows its value shape (JSON), the facts the model
// needs (kindInfo), the client check (a proposal is blocked until it passes), the preview rows of the proposal card
// and the write on Accept (one undo step). The chat, the transport and the renderers know nothing kind-specific.

export interface IAIPropertyTarget {
  obj: Base;
  propertyName: string;
  kind: AIPropertyKind;
  // logicItem: the Logic tab item (undefined: a new item)
  logicItem?: SurveyLogicItem;
  // the registry's definition of the conversation (its kind members win over another definition of the same kind)
  context?: any;
}

export interface IAIKindCheck {
  ok: boolean;
  findings: Array<AIValidationFinding>;
  rows: Array<AIPreviewRow>;
  samples?: Array<AISampleResult>;
  // the value as it will be written (primitives of a list turned into objects, a text string into a locale map...)
  value: any;
}

export interface IAIPropertyKindHandler {
  kind: AIPropertyKind;
  fits(obj: Base, prop: JsonObjectProperty): boolean;
  getValue(creator: SurveyCreatorModel, target: IAIPropertyTarget): any;
  getKindInfo?(creator: SurveyCreatorModel, target: IAIPropertyTarget): any;
  check(creator: SurveyCreatorModel, target: IAIPropertyTarget, value: any, tests?: { valid?: Array<string>, invalid?: Array<string> }): IAIKindCheck;
  write(creator: SurveyCreatorModel, target: IAIPropertyTarget, value: any): void;
  // example requests (English; the chat localizes the known ones by key)
  examples(creator: SurveyCreatorModel, target: IAIPropertyTarget): Array<string>;
  // the texts the model may refer to ({name} in texts, names in logic)
  needsVariables?: boolean;
}

const lower = (s: any): string => String(s === undefined || s === null ? "" : s).toLowerCase();
const short = (v: any, max: number = 80): string => {
  if (v === undefined || v === null || v === "") return "";
  const s = typeof v === "string" ? v : JSON.stringify(v);
  return s.length > max ? s.substring(0, max - 1) + "..." : s;
};
// the separator of summaries (a middle dot)
const dot = " " + String.fromCharCode(183) + " ";
const err = (code: string, message: string): AIValidationFinding => ({ severity: "error", code: code, message: message });
const warn = (code: string, message: string): AIValidationFinding => ({ severity: "warning", code: code, message: message });

function jsonErrors(json: any, obj: Base): Array<string> {
  const jsonObj = new JsonObject();
  jsonObj.toObject(json, obj);
  return (jsonObj.errors || []).slice(0, 6).map((e: any) => e.message || e.description || String(e));
}
function getPropValueJson(obj: any, name: string): any {
  const v = obj[name];
  if (Array.isArray(v)) return v.map((o: any) => !!o && typeof o.getType === "function" ? Object.assign({ type: o.getType() }, o.toJSON()) : o);
  return v;
}

// ---------- itemvalues: choices, rows, columns of a single-select matrix, rateValues ----------

function itemValueJson(item: any): any {
  if (item instanceof ItemValue) {
    const json: any = item.toJSON();
    return typeof json === "object" ? json : { value: json };
  }
  return typeof item === "object" ? item : { value: item };
}
function itemText(json: any): string {
  if (!json) return "";
  const t = json.text;
  if (typeof t === "string") return t;
  if (!!t && typeof t === "object") return t.default || t[Object.keys(t)[0]] || "";
  return String(json.value);
}
// conditions that compare a question with one of its values ("{q} = 'x'", "{q} contains 'x'", "anyof [...'x'...]")
function findValueUsages(survey: SurveyModel, questionName: string, value: any): Array<string> {
  const res: Array<string> = [];
  const name = lower(questionName);
  const v = lower(value);
  const visit = (obj: any, where: string) => {
    if (!obj || !obj.getType) return;
    Serializer.getPropertiesByObj(obj).forEach(p => {
      if (p.type !== "condition" && p.type !== "expression") return;
      const e = lower(obj[p.name]);
      if (!!e && e.indexOf("{" + name) > -1 && (e.indexOf("'" + v + "'") > -1 || e.indexOf("\"" + v + "\"") > -1 || new RegExp("[=\\s,\\[]" + v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(\\s|,|\\]|$)").test(e))) {
        res.push(where + "." + p.name);
      }
    });
  };
  getAllQuestionsDeep(survey).forEach((q: any) => visit(q, q.name));
  survey.getAllPanels(false, true).forEach((p: any) => visit(p, p.name));
  survey.pages.forEach((p: any) => visit(p, p.name));
  survey.triggers.forEach((t: any, i: number) => visit(t, "triggers[" + i + "]"));
  survey.calculatedValues.forEach((c: any) => visit(c, c.name));
  return res.slice(0, 5);
}

const itemValuesKind: IAIPropertyKindHandler = {
  kind: "itemvalues",
  fits: (obj, prop) => {
    if (prop.type.indexOf("[]") < 0) return false;
    const cls = prop.className || prop.type.replace("[]", "");
    return lower(cls) === "itemvalue" || Serializer.isDescendantOf(cls, "itemvalue");
  },
  getValue: (creator, target) => ((<any>target.obj)[target.propertyName] || []).map(itemValueJson),
  getKindInfo: (creator, target) => {
    const obj: any = target.obj;
    const info: any = { list: target.propertyName, count: (obj[target.propertyName] || []).length };
    ["showOtherItem", "showNoneItem", "showSelectAllItem", "choicesOrder", "colCount"].forEach(p => { if (obj[p] !== undefined && obj[p] !== false && obj[p] !== "none") info[p] = obj[p]; });
    info.itemProperties = ["value", "text", "visibleIf", "enableIf"];
    return info;
  },
  check: (creator, target, value) => {
    const findings: Array<AIValidationFinding> = [];
    const obj: any = target.obj;
    if (!Array.isArray(value)) return { ok: false, findings: [err("kind:not-a-list", "The value must be a list of items {value, text}.")], rows: [], value: value };
    const items = value.map(v => (v === null || typeof v !== "object") ? { value: v } : v);
    const seen: { [v: string]: boolean } = {};
    items.forEach((it: any, i: number) => {
      if (it.value === undefined || it.value === null || it.value === "") findings.push(err("kind:no-value", "Item " + (i + 1) + " has no value."));
      const key = lower(it.value);
      if (seen[key]) findings.push(err("kind:duplicate-value", "The value " + it.value + " is used twice. Values must be unique."));
      seen[key] = true;
      if (it.text !== undefined && typeof it.text !== "string" && typeof it.text !== "object") findings.push(err("kind:bad-text", "The text of " + it.value + " must be a string."));
      ["visibleIf", "enableIf"].forEach(p => {
        if (typeof it[p] === "string" && !!it[p].trim() && !!parseExpressionError(it[p])) findings.push(err("kind:bad-expression", "The " + p + " of " + it.value + " does not parse."));
      });
    });
    if (items.length > 500) findings.push(err("kind:too-many", "At most 500 items."));
    const temp: any = Serializer.createClass(obj.getType());
    if (!!temp) jsonErrors({ name: "q", [target.propertyName]: items }, temp).forEach(e => findings.push(err("kind:json", e)));
    // rows by value: same / changed text / added / removed; removed values still used in logic are warnings
    const before: Array<any> = itemValuesKind.getValue(creator, target);
    const rows: Array<AIPreviewRow> = [];
    items.forEach((it: any) => {
      const old = before.filter(b => lower(b.value) === lower(it.value))[0];
      if (!old) rows.push({ label: String(it.value), after: itemText(it), status: "added" });
      else rows.push({ label: String(it.value), before: itemText(old), after: itemText(it), status: itemText(old) === itemText(it) && Helpers.isTwoValueEquals(old, it) ? "same" : "changed" });
    });
    const owner: any = obj instanceof Question ? obj : obj.colOwner || obj.locOwner;
    before.forEach(b => {
      if (items.some((it: any) => lower(it.value) === lower(b.value))) return;
      rows.push({ label: String(b.value), before: itemText(b), status: "removed" });
      const used = !!owner && !!owner.name ? findValueUsages(creator.survey, owner.name, b.value) : [];
      if (used.length > 0) findings.push(warn("kind:removed-value-used", "The removed value " + b.value + " is still used in " + used.join(", ") + "."));
    });
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, value: items };
  },
  write: (creator, target, value) => { (<any>target.obj)[target.propertyName] = value; },
  examples: (creator, target) => {
    const has = ((<any>target.obj)[target.propertyName] || []).length > 0;
    return has ? ["aiex.exItemsSort", "aiex.exItemsAddOther", "aiex.exItemsValues"] : ["aiex.exItemsCountries", "aiex.exItemsScale"];
  },
};

// ---------- columns: matrix dropdown / dynamic columns ----------

function columnSummary(json: any): string {
  if (!json) return "";
  const parts: Array<string> = [];
  if (!!json.title) parts.push(itemText({ text: json.title }));
  parts.push(json.cellType || "default");
  if (Array.isArray(json.choices)) parts.push(json.choices.length + " choices");
  if (json.isRequired) parts.push("required");
  return parts.join(dot);
}
const columnsKind: IAIPropertyKindHandler = {
  kind: "columns",
  fits: (obj, prop) => lower(prop.className) === "matrixdropdowncolumn" && prop.name === "columns",
  getValue: (creator, target) => ((<any>target.obj).columns || []).map((c: MatrixDropdownColumn) => c.toJSON()),
  getKindInfo: (creator, target) => ({
    matrixType: target.obj.getType(),
    defaultCellType: (<any>target.obj).cellType,
    cellTypes: ["dropdown", "checkbox", "radiogroup", "tagbox", "text", "comment", "boolean", "expression", "rating"],
    rows: Array.isArray((<any>target.obj).rows) ? (<any>target.obj).rows.map((r: any) => r.value).slice(0, 20) : undefined,
  }),
  check: (creator, target, value) => {
    const findings: Array<AIValidationFinding> = [];
    if (!Array.isArray(value)) return { ok: false, findings: [err("kind:not-a-list", "The value must be a list of column JSON objects.")], rows: [], value: value };
    const seen: { [n: string]: boolean } = {};
    value.forEach((c: any, i: number) => {
      if (!c || typeof c !== "object" || !c.name) { findings.push(err("kind:no-name", "Column " + (i + 1) + " has no name.")); return; }
      if (seen[lower(c.name)]) findings.push(err("kind:duplicate-name", "The column name " + c.name + " is used twice."));
      seen[lower(c.name)] = true;
      if (!!c.cellType && columnsKind.getKindInfo(creator, target).cellTypes.indexOf(c.cellType) < 0 && c.cellType !== "default") findings.push(err("kind:cell-type", "Unknown cellType " + c.cellType + "."));
      ["visibleIf", "enableIf", "requiredIf", "expression", "totalExpression"].forEach(p => {
        if (typeof c[p] === "string" && !!c[p].trim() && !!parseExpressionError(c[p])) findings.push(err("kind:bad-expression", "The " + p + " of column " + c.name + " does not parse."));
      });
    });
    const temp: any = Serializer.createClass(target.obj.getType());
    jsonErrors({ name: "q", columns: value }, temp).forEach(e => findings.push(err("kind:json", e)));
    const before: Array<any> = columnsKind.getValue(creator, target);
    const rows: Array<AIPreviewRow> = [];
    value.forEach((c: any) => {
      if (!c || !c.name) return;
      const old = before.filter(b => lower(b.name) === lower(c.name))[0];
      if (!old) rows.push({ label: c.name, after: columnSummary(c), status: "added" });
      else rows.push({ label: c.name, before: columnSummary(old), after: columnSummary(c), status: Helpers.isTwoValueEquals(old, c, false, true, false) ? "same" : "changed" });
    });
    before.forEach(b => { if (!value.some((c: any) => !!c && lower(c.name) === lower(b.name))) rows.push({ label: b.name, before: columnSummary(b), status: "removed" }); });
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, value: value };
  },
  write: (creator, target, value) => {
    const temp: any = Serializer.createClass(target.obj.getType());
    temp.fromJSON({ columns: value });
    const created = temp.columns.slice();
    temp.columns.splice(0, temp.columns.length);
    (<any>target.obj).columns = created;
  },
  examples: (creator, target) => ((<any>target.obj).columns || []).length > 0 ?
    ["aiex.exColumnsRequired", "aiex.exColumnsAdd"] : ["aiex.exColumnsProducts", "aiex.exColumnsContacts"],
};

// ---------- validators ----------

function validatorTypes(): Array<string> {
  return Serializer.getChildrenClasses("surveyvalidator", true).map(c => c.name);
}
function validatorSummary(json: any): string {
  if (!json) return "";
  const parts: Array<string> = [];
  if (json.regex) parts.push("/" + json.regex + "/");
  if (json.minValue !== undefined || json.maxValue !== undefined) parts.push((json.minValue ?? "") + " .. " + (json.maxValue ?? ""));
  if (json.minLength !== undefined || json.maxLength !== undefined) parts.push("length " + (json.minLength ?? 0) + " .. " + (json.maxLength ?? ""));
  if (json.minCount !== undefined || json.maxCount !== undefined) parts.push("count " + (json.minCount ?? 0) + " .. " + (json.maxCount ?? ""));
  if (json.expression) parts.push(json.expression);
  if (json.text) parts.push("\"" + itemText({ text: json.text }) + "\"");
  return parts.join(dot);
}
// The question's JSON with only what answers are checked against: the type, the input type, and the validators.
function questionShell(q: any, extra: any): any {
  const json: any = { type: q.getType(), name: "q" };
  ["inputType", "min", "max", "maxLength", "choices", "rateMin", "rateMax", "isRequired"].forEach(p => {
    if (q[p] !== undefined && p !== "choices") json[p] = q[p];
  });
  if (Array.isArray(q.choices) && q.choices.length > 0) json.choices = q.choices.map(itemValueJson);
  return Object.assign(json, extra);
}
function runAnswer(questionJson: any, input: string): { valid: boolean, output?: string, errors: Array<string> } {
  const survey = new SurveyModel({ checkErrorsMode: "onValueChanged", elements: [questionJson] });
  const q: any = survey.getQuestionByName("q");
  let v: any = input;
  if (q.inputType === "number" || q.inputType === "range") { const n = Number(input); v = input === "" || isNaN(n) ? input : n; }
  q.value = v;
  const ok = !q.hasErrors(false);
  const errors = q.errors.map((e: any) => e.getText());
  return { valid: ok, errors: errors };
}

const validatorsKind: IAIPropertyKindHandler = {
  kind: "validators",
  fits: (obj, prop) => prop.name === "validators" && obj instanceof Question,
  getValue: (creator, target) => getPropValueJson(target.obj, "validators") || [],
  getKindInfo: (creator, target) => ({
    validatorTypes: validatorTypes(),
    questionType: target.obj.getType(),
    inputType: (<any>target.obj).inputType,
    note: "Use expressionvalidator with {q} for cross-question rules. regexvalidator.regex is a JavaScript regular expression without slashes.",
  }),
  check: (creator, target, value, tests) => {
    const findings: Array<AIValidationFinding> = [];
    if (!Array.isArray(value)) return { ok: false, findings: [err("kind:not-a-list", "The value must be a list of validator JSON objects {type, ...}.")], rows: [], value: value };
    const types = validatorTypes();
    value.forEach((v: any, i: number) => {
      if (!v || typeof v !== "object" || types.indexOf(lower(v.type)) < 0) { findings.push(err("kind:validator-type", "Validator " + (i + 1) + ": unknown type " + (v && v.type) + ". Available: " + types.join(", ") + ".")); return; }
      if (v.regex !== undefined) {
        try { new RegExp(v.regex); } catch(e) { findings.push(err("kind:bad-regex", "The regex " + v.regex + " is not valid: " + (e && e.message))); }
      }
      if (lower(v.type) === "expressionvalidator" && typeof v.expression === "string" && !!v.expression.trim()) {
        if (!!parseExpressionError(v.expression)) findings.push(err("kind:bad-expression", "The expression " + v.expression + " does not parse."));
      }
      jsonErrors(v, Serializer.createClass(lower(v.type))).forEach(e => findings.push(err("kind:json", e)));
    });
    const before: Array<any> = validatorsKind.getValue(creator, target);
    const rows: Array<AIPreviewRow> = [];
    const n = Math.max(value.length, before.length);
    for (let i = 0; i < n; i++) {
      const a = before[i]; const b = value[i];
      if (!a) rows.push({ label: b.type, after: validatorSummary(b), status: "added" });
      else if (!b) rows.push({ label: a.type, before: validatorSummary(a), status: "removed" });
      else rows.push({ label: b.type, before: validatorSummary(a), after: validatorSummary(b), status: Helpers.isTwoValueEquals(a, b) ? "same" : "changed" });
    }
    // the model's own test answers, run through the new validators on a copy of the question
    const samples: Array<AISampleResult> = [];
    if (findings.length === 0 && !!tests) {
      const shell = questionShell(target.obj, { validators: value });
      const run = (input: string, expected: "valid" | "invalid") => {
        const r = runAnswer(shell, input);
        const actual = r.valid ? "valid" : "invalid";
        samples.push({ input: input, expected: expected, actual: actual, message: r.errors[0], ok: actual === expected });
      };
      (tests.valid || []).slice(0, 6).forEach(s => run(String(s), "valid"));
      (tests.invalid || []).slice(0, 6).forEach(s => run(String(s), "invalid"));
      samples.filter(s => !s.ok).forEach(s => findings.push(err("kind:test-failed", "The test answer \"" + s.input + "\" should be " + s.expected + " but is " + s.actual + ".")));
    }
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, samples: samples, value: value };
  },
  write: (creator, target, value) => {
    const temp: any = Serializer.createClass(target.obj.getType());
    temp.fromJSON({ validators: value });
    const created = temp.validators.slice();
    temp.validators.splice(0, temp.validators.length);
    (<any>target.obj).validators = created;
  },
  examples: () => ["aiex.exValidatorsPostcode", "aiex.exValidatorsRange", "aiex.exValidatorsWords"],
};

// ---------- mask: maskType + maskSettings of a text question ----------

const maskTypes = ["none", "pattern", "numeric", "datetime", "currency"];
function maskValueOf(q: any): any {
  const settings = !!q.maskSettings && typeof q.maskSettings.getData === "function" ? q.maskSettings.getData() : {};
  return { maskType: q.maskType || "none", maskSettings: settings || {} };
}
// what a respondent types (with or without the fixed characters) is formatted by the mask
function isMaskValid(type: string, mask: any, input: string): { valid: boolean, output: string } {
  if (type === "pattern") {
    const pattern: string = mask.pattern || "";
    const literals = pattern.replace(/[9a#]/g, "").replace(/[^0-9a-zA-Z]/g, "");
    let raw = String(input).replace(/[^0-9a-zA-Z]/g, "");
    // a typed prefix that the pattern already has ("+1 212...") is not part of the answer
    if (!!literals && raw.indexOf(literals) === 0 && raw.length > (pattern.match(/[9a#]/g) || []).length) raw = raw.substring(literals.length);
    const output = mask.getMaskedValue(raw);
    const unmasked = String(mask.getUnmaskedValue(output) || "");
    const required = (pattern.match(/[9a#]/g) || []).length;
    return { valid: unmasked.length >= required && required > 0, output: output };
  }
  const output = mask.getMaskedValue(mask.getUnmaskedValue(input));
  const unmasked = mask.getUnmaskedValue(input);
  if (type === "numeric" || type === "currency") return { valid: typeof unmasked === "number" && !isNaN(unmasked) && String(input).replace(/[^0-9]/g, "").length > 0, output: output };
  if (type === "datetime") return { valid: !!unmasked && !isNaN(new Date(unmasked).getTime()), output: output };
  return { valid: true, output: output };
}
const maskKind: IAIPropertyKindHandler = {
  kind: "mask",
  fits: (obj, prop) => prop.name === "maskSettings" || prop.name === "maskType",
  getValue: (creator, target) => maskValueOf(target.obj),
  getKindInfo: () => ({
    maskTypes: maskTypes,
    settings: {
      pattern: "pattern: 9 = digit, a = letter, # = digit or letter, other characters are literals",
      numeric: "decimalSeparator, thousandsSeparator, precision, allowNegativeValues, min, max",
      datetime: "pattern with mm, dd, yyyy, HH, MM, ss; min, max",
      currency: "prefix, suffix, decimalSeparator, thousandsSeparator, precision",
    },
    saveMaskedValue: "maskSettings.saveMaskedValue stores the formatted text instead of the raw value",
  }),
  check: (creator, target, value, tests) => {
    const findings: Array<AIValidationFinding> = [];
    if (!value || typeof value !== "object" || maskTypes.indexOf(value.maskType) < 0) {
      return { ok: false, findings: [err("kind:mask-type", "The value must be {maskType, maskSettings}; maskType is one of " + maskTypes.join(", ") + ".")], rows: [], value: value };
    }
    const settings = value.maskSettings || {};
    if (value.maskType === "pattern" && !settings.pattern) findings.push(err("kind:no-pattern", "A pattern mask needs maskSettings.pattern."));
    const q: any = Serializer.createClass("text");
    q.maskType = value.maskType;
    if (!!q.maskSettings && value.maskType !== "none") {
      jsonErrors(settings, q.maskSettings).forEach(e => findings.push(err("kind:json", e)));
      q.maskSettings.fromJSON(settings);
    }
    const before = maskKind.getValue(creator, target);
    const rows: Array<AIPreviewRow> = [{ label: "maskType", before: before.maskType, after: value.maskType, status: before.maskType === value.maskType ? "same" : "changed" }];
    const keys: Array<string> = [];
    Object.keys(before.maskSettings || {}).concat(Object.keys(settings)).forEach(k => { if (keys.indexOf(k) < 0) keys.push(k); });
    keys.forEach(k => {
      const a = (before.maskSettings || {})[k]; const b = settings[k];
      rows.push({ label: k, before: short(a), after: short(b), status: a === undefined ? "added" : b === undefined ? "removed" : Helpers.isTwoValueEquals(a, b) ? "same" : "changed" });
    });
    const samples: Array<AISampleResult> = [];
    if (findings.length === 0 && !!tests && value.maskType !== "none") {
      const run = (input: string, expected: "valid" | "invalid") => {
        const r = isMaskValid(value.maskType, q.maskSettings, input);
        const actual = r.valid ? "valid" : "invalid";
        samples.push({ input: input, expected: expected, actual: actual, output: r.output, ok: actual === expected });
      };
      (tests.valid || []).slice(0, 6).forEach(s => run(String(s), "valid"));
      (tests.invalid || []).slice(0, 6).forEach(s => run(String(s), "invalid"));
      samples.filter(s => !s.ok).forEach(s => findings.push(err("kind:test-failed", "The test input \"" + s.input + "\" becomes \"" + s.output + "\" and is " + s.actual + ", expected " + s.expected + ".")));
    }
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, samples: samples, value: { maskType: value.maskType, maskSettings: settings } };
  },
  write: (creator, target, value) => {
    const q: any = target.obj;
    // the mask editor of the property grid builds its panel from the grid's own values: when the grid shows the
    // question, the mask is written through the grid's questions (the editor's write path), so the panel follows
    const model: any = (<any>creator).designerPropertyGrid;
    const grid: any = !!model && model.obj === q ? creator.propertyGrid : undefined;
    const typeQ: any = !!grid ? grid.getQuestionByName("maskType") : undefined;
    if (!!typeQ) typeQ.value = value.maskType; else q.maskType = value.maskType;
    if (value.maskType === "none" || !q.maskSettings) return;
    const settings = value.maskSettings || {};
    q.maskSettings.fromJSON(settings);
    const settingsQ: any = !!grid ? grid.getQuestionByName("maskSettings") : undefined;
    const panel: any = !!settingsQ ? settingsQ.contentPanel : undefined;
    if (!!panel) Object.keys(settings).forEach(k => { const pq = panel.getQuestionByName(k); if (!!pq) pq.value = q.maskSettings[k]; });
  },
  examples: () => ["aiex.exMaskPhone", "aiex.exMaskCurrency", "aiex.exMaskDate"],
};

// ---------- text: one localizable string, in the editing locale or in several locales (translations) ----------

function getLocString(target: IAIPropertyTarget): any {
  const obj: any = target.obj;
  return typeof obj.getLocalizableString === "function" ? obj.getLocalizableString(target.propertyName) : undefined;
}
function knownNames(survey: SurveyModel): Array<string> {
  const res: Array<string> = [];
  getAllQuestionsDeep(survey).forEach((q: any) => res.push(lower(q.getValueName ? q.getValueName() : q.name), lower(q.name)));
  survey.calculatedValues.forEach((c: any) => res.push(lower(c.name)));
  (survey.getVariableNames ? survey.getVariableNames() : []).forEach((n: string) => res.push(lower(n)));
  ["pageno", "pagecount", "correctanswers", "incorrectanswers", "questioncount", "locale"].forEach(n => res.push(n));
  return res;
}
function placeholders(text: string): Array<string> {
  const res: Array<string> = [];
  const re = /\{([^{}]+)\}/g;
  let m: RegExpExecArray;
  while(!!(m = re.exec(text || ""))) res.push(m[1].trim());
  return res;
}
const textTypes = ["string", "text", "html"];
const textKind: IAIPropertyKindHandler = {
  kind: "text",
  needsVariables: true,
  fits: (obj, prop) => prop.isLocalizable && textTypes.indexOf(prop.type) > -1 && typeof (<any>obj).getLocalizableString === "function",
  getValue: (creator, target) => {
    const loc = getLocString(target);
    if (!loc) return "";
    const json = loc.getJson();
    if (json === undefined || json === null) return {};
    return typeof json === "string" ? { default: json } : json;
  },
  getKindInfo: (creator, target) => {
    const prop = Serializer.findProperty(target.obj.getType(), target.propertyName);
    return {
      isHtml: !!prop && prop.type === "html",
      isMultiline: !!prop && (prop.type === "text" || prop.type === "html"),
      editingLocale: creator.survey.locale || "default",
      defaultLocale: surveyLocalization.defaultLocale,
      valueShape: "{ \"<locale>\": \"text\" }; \"default\" is the survey's default language. Locales you leave out stay unchanged; \"\" removes a translation.",
      piping: "{questionName} inserts an answer; {questionName.length}, {calculatedValueName}, {pageno}, {pagecount} are allowed",
    };
  },
  check: (creator, target, value) => {
    const findings: Array<AIValidationFinding> = [];
    const editing = creator.survey.locale || "default";
    const map: any = typeof value === "string" ? { [editing]: value } : value;
    if (!map || typeof map !== "object" || Array.isArray(map)) return { ok: false, findings: [err("kind:bad-text", "The value must be a string or {locale: text}.")], rows: [], value: value };
    const locales = surveyLocalization.getLocales(false);
    const names = knownNames(creator.survey);
    const before: any = textKind.getValue(creator, target);
    const defaultText = typeof map.default === "string" ? map.default : before.default || "";
    const isHtml = textKind.getKindInfo(creator, target).isHtml;
    Object.keys(map).forEach(loc => {
      const text = map[loc];
      // survey texts may use any locale code; the creator's loaded UI locales are no limit
      if (loc !== "default" && locales.indexOf(loc) < 0 && !/^[a-z]{2,3}(-[a-zA-Z]{2,4})?$/.test(loc)) findings.push(err("kind:locale", "Unknown locale " + loc + "."));
      if (typeof text !== "string") { findings.push(err("kind:bad-text", "The " + loc + " text must be a string.")); return; }
      placeholders(text).forEach(p => {
        const base = lower(p.split(".")[0].split("[")[0]);
        if (names.indexOf(base) < 0) findings.push(err("kind:unknown-placeholder", "{" + p + "} in the " + loc + " text is no question, calculated value or variable of the survey."));
      });
      if (loc !== "default" && !!text && !!defaultText) {
        const a = placeholders(defaultText).map(lower).sort().join(","); const b = placeholders(text).map(lower).sort().join(",");
        if (a !== b) findings.push(warn("kind:placeholders-differ", "The " + loc + " text does not keep the placeholders of the default text."));
      }
      if (/<script|javascript:|on\w+\s*=/i.test(text)) findings.push(err("kind:unsafe-html", "The " + loc + " text contains script."));
      if (!isHtml && /<\/?[a-z][^>]*>/i.test(text) && target.propertyName !== "title") findings.push(warn("kind:markup", "The " + loc + " text contains HTML tags; this property shows plain text unless markdown is set up."));
    });
    const rows: Array<AIPreviewRow> = [];
    Object.keys(map).forEach(loc => {
      const a = before[loc]; const b = map[loc];
      rows.push({ label: loc, before: a, after: b, status: a === undefined ? "added" : b === "" ? "removed" : a === b ? "same" : "changed" });
    });
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, value: map };
  },
  write: (creator, target, value) => {
    const loc = getLocString(target);
    if (!loc) return;
    Object.keys(value).forEach(l => loc.setLocaleText(l === "default" ? "" : l, value[l] || ""));
  },
  examples: (creator, target) => {
    const has = !!getLocString(target) && !getLocString(target).isEmpty;
    return has ? ["aiex.exTextShorter", "aiex.exTextFriendly", "aiex.exTextTranslate"] : ["aiex.exTextWrite", "aiex.exTextPiping"];
  },
};

// ---------- value: defaultValue, correctAnswer ----------

function valueText(q: any, v: any): string {
  if (v === undefined || v === null || v === "") return "";
  const choices: Array<any> = Array.isArray(q.choices) ? q.choices : [];
  const text = (x: any) => { const c = choices.filter((ch: any) => Helpers.isTwoValueEquals(ch.value, x))[0]; return !!c ? c.text + " (" + x + ")" : JSON.stringify(x); };
  if (Array.isArray(v)) return v.map(text).join(", ");
  if (choices.length > 0) return text(v);
  return short(v, 200);
}
const valueKind: IAIPropertyKindHandler = {
  kind: "value",
  fits: (obj, prop) => (prop.name === "defaultValue" || prop.name === "correctAnswer") && obj instanceof Question,
  getValue: (creator, target) => Helpers.getUnbindValue((<any>target.obj)[target.propertyName]),
  getKindInfo: (creator, target) => {
    const q: any = target.obj;
    const info: any = { questionType: q.getType(), valueShape: describeValueShape(q) };
    if (Array.isArray(q.choices) && q.choices.length > 0) info.choices = q.choices.slice(0, 50).map((c: any) => ({ value: c.value, text: c.text }));
    if (Array.isArray(q.rows) && q.rows.length > 0) info.rows = q.rows.slice(0, 30).map((r: any) => r.value !== undefined ? r.value : r);
    if (Array.isArray(q.columns) && q.columns.length > 0) info.columns = q.columns.slice(0, 30).map((c: any) => c.name || c.value);
    return info;
  },
  check: (creator, target, value) => {
    const findings: Array<AIValidationFinding> = [];
    const q: any = target.obj;
    if (value !== null && value !== undefined) {
      const json = q.toJSON();
      delete json.defaultValue; delete json.correctAnswer; delete json.visibleIf; delete json.enableIf; delete json.isRequired;
      const survey = new SurveyModel({ elements: [Object.assign({ type: q.getType(), name: q.name }, json)] });
      const copy: any = survey.getQuestionByName(q.name);
      copy.value = value;
      if (!Helpers.isTwoValueEquals(copy.value, value, false, true, false)) findings.push(err("kind:value-shape", "The question does not keep this value (it became " + JSON.stringify(copy.value) + "). Expected: " + describeValueShape(q) + "."));
      const choices: Array<any> = Array.isArray(q.choices) ? q.choices : [];
      if (choices.length > 0 && !q.showOtherItem && !q.allowCustomChoices) {
        const list = Array.isArray(value) ? value : [value];
        list.forEach(v => { if (!choices.some((c: any) => Helpers.isTwoValueEquals(c.value, v))) findings.push(err("kind:unknown-choice", "The value " + JSON.stringify(v) + " is not one of the choices.")); });
      }
      if (q.getType() === "checkbox" && !Array.isArray(value)) findings.push(err("kind:value-shape", "A checkbox value is a list."));
    }
    const before = valueKind.getValue(creator, target);
    const rows: Array<AIPreviewRow> = [{ label: target.propertyName, before: valueText(q, before), after: valueText(q, value), status: Helpers.isValueEmpty(before) ? "added" : Helpers.isValueEmpty(value) ? "removed" : Helpers.isTwoValueEquals(before, value) ? "same" : "changed" }];
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, value: value };
  },
  write: (creator, target, value) => { (<any>target.obj)[target.propertyName] = value; },
  examples: (creator, target) => target.propertyName === "correctAnswer" ? ["aiex.exValueCorrect"] : ["aiex.exValueDefault", "aiex.exValueToday"],
};
function describeValueShape(q: any): string {
  const t = q.getType();
  if (t === "checkbox" || t === "tagbox" || t === "ranking") return "a list of choice values";
  if (t === "radiogroup" || t === "dropdown") return "one choice value";
  if (t === "boolean") return "true or false (or valueTrue / valueFalse)";
  if (t === "rating") return "a number (or a rateValues value)";
  if (t === "matrix") return "an object {rowValue: columnValue}";
  if (t === "matrixdropdown") return "an object {rowValue: {columnName: cellValue}}";
  if (t === "matrixdynamic" || t === "paneldynamic") return "a list of objects {name: value}";
  if (t === "multipletext") return "an object {itemName: text}";
  if (t === "text" && (q.inputType === "number" || q.inputType === "range")) return "a number";
  if (t === "text" && q.inputType === "date") return "a date string yyyy-mm-dd";
  return "a string";
}

// ---------- logicItem: one Logic tab item (one condition and its actions) ----------

function logicTypes(creator: SurveyCreatorModel): Array<SurveyLogicType> {
  return SurveyLogicTypes.types.map(t => new SurveyLogicType(t, creator.survey, creator));
}
function isTriggerType(lt: SurveyLogicType): boolean { return lt.baseClass.indexOf("trigger") > -1; }
const triggerProps = ["setToName", "setValue", "fromName", "gotoName", "runExpression", "isVariable"];
const elementBases = ["page", "panel", "question", "matrixdropdowncolumn"];

function findLogicTarget(survey: SurveyModel, base: string, name: string): Base {
  if (!name) return undefined;
  if (base === "page") return survey.getPageByName(name);
  if (base === "panel") return <any>survey.getPanelByName(name);
  if (base === "matrixdropdowncolumn") {
    const [m, c] = name.split(".");
    const q: any = survey.getQuestionByName(m);
    return !!q && Array.isArray(q.columns) ? q.columns.filter((col: any) => lower(col.name) === lower(c))[0] : undefined;
  }
  const q: any = survey.getQuestionByName(name);
  if (!!q && Serializer.isDescendantOf(q.getType(), base)) return q;
  return !!q && base === "question" ? q : undefined;
}
function logicItemValue(item: SurveyLogicItem): any {
  if (!item) return { expression: "", actions: [] };
  return {
    expression: item.expression || "",
    actions: item.actions.filter(a => !!a.logicType).map(a => {
      const res: any = { type: a.logicType.name };
      if (isTriggerType(a.logicType)) triggerProps.forEach(p => { const v = (<any>a.element)[p]; if (v !== undefined && v !== "" && v !== false) res[p] = v; });
      else res.target = a.elementName;
      return res;
    }),
  };
}
function actionText(creator: SurveyCreatorModel, a: any): string {
  const lt = logicTypes(creator).filter(t => t.name === a.type)[0];
  const name = !!lt ? lt.displayName : a.type;
  const parts = [a.target, a.setToName, a.fromName, a.gotoName, a.setValue !== undefined ? JSON.stringify(a.setValue) : undefined, a.runExpression].filter(x => x !== undefined && x !== "");
  return name + (parts.length > 0 ? ": " + parts.join(dot) : "");
}
const logicItemKind: IAIPropertyKindHandler = {
  kind: "logicItem",
  needsVariables: true,
  fits: () => false,
  getValue: (creator, target) => logicItemValue(target.logicItem),
  getKindInfo: (creator) => ({
    actionTypes: logicTypes(creator).filter(t => t.visible || isTriggerType(t)).filter(t => elementBases.indexOf(t.baseClass) > -1 || isTriggerType(t))
      .map(t => ({ type: t.name, applies: isTriggerType(t) ? "survey trigger" : t.baseClass + "." + t.propertyName, description: t.description, triggerProperties: isTriggerType(t) ? (t.questionNames || []).concat(t.dynamicPropertyName ? [t.dynamicPropertyName] : t.name === "trigger_runExpression" ? ["runExpression"] : []) : undefined })),
    valueShape: "{ expression, actions: [{ type, target? (element name; column: matrix.column), setToName?, setValue?, fromName?, gotoName?, runExpression? }] }",
  }),
  check: (creator, target, value) => {
    const findings: Array<AIValidationFinding> = [];
    if (!value || typeof value !== "object" || typeof value.expression !== "string" || !Array.isArray(value.actions)) {
      return { ok: false, findings: [err("kind:shape", "The value must be {expression, actions: [...]}.")], rows: [], value: value };
    }
    const survey = creator.survey;
    const types = logicTypes(creator);
    if (!value.expression.trim()) findings.push(err("kind:no-expression", "The logic item needs a condition."));
    else if (!!parseExpressionError(value.expression)) findings.push(err("kind:bad-expression", "The condition does not parse."));
    if (value.actions.length === 0) findings.push(err("kind:no-actions", "The logic item needs at least one action."));
    let site: { obj: Base, propertyName: string } = undefined;
    value.actions.forEach((a: any, i: number) => {
      const lt = types.filter(t => t.name === (a && a.type))[0];
      if (!lt) { findings.push(err("kind:action-type", "Action " + (i + 1) + ": unknown type " + (a && a.type) + ".")); return; }
      if (isTriggerType(lt)) {
        const trigger: any = Serializer.createClass(lt.baseClass);
        const json: any = {}; triggerProps.forEach(p => { if (a[p] !== undefined) json[p] = a[p]; });
        jsonErrors(json, trigger).forEach(e => findings.push(err("kind:json", e)));
        ["setToName", "fromName"].forEach(p => { if (!!a[p] && !survey.getQuestionByValueName(a[p]) && !survey.getQuestionByName(a[p]) && !survey.calculatedValues.some((c: any) => lower(c.name) === lower(a[p]))) findings.push(warn("kind:unknown-name", "No question " + a[p] + " (" + p + "); it is set as a variable.")); });
        if (!!a.gotoName && !survey.getQuestionByName(a.gotoName)) findings.push(err("kind:unknown-name", "No question " + a.gotoName + " to skip to."));
        if (!!a.runExpression && !!parseExpressionError(a.runExpression)) findings.push(err("kind:bad-expression", "runExpression does not parse."));
        return;
      }
      if (elementBases.indexOf(lt.baseClass) < 0) { findings.push(err("kind:unsupported", "The prototype does not write " + lt.name + " actions.")); return; }
      const el = findLogicTarget(survey, lt.baseClass, a.target);
      if (!el) { findings.push(err("kind:unknown-target", "Action " + lt.name + ": no " + lt.baseClass + " named " + a.target + ".")); return; }
      if (!site) site = { obj: el, propertyName: lt.propertyName };
      // an action whose property already has another condition overwrites it
      const current = (<any>el)[lt.propertyName];
      const own = !!target.logicItem && target.logicItem.actions.some(x => x.element === el && !!x.logicType && x.logicType.propertyName === lt.propertyName);
      if (!!current && !own && lower(current) !== lower(value.expression)) findings.push(warn("kind:overwrites", a.target + "." + lt.propertyName + " already has the condition " + current + "; it is replaced."));
    });
    // the condition is linted where the first element action puts it (names, types, choice values)
    if (!!site && findings.filter(f => f.severity === "error").length === 0) {
      const out = validateExpressionWrite(creator, site.obj, site.propertyName, value.expression, getExpressionLintOptions(creator));
      out.result.findings.forEach(f => findings.push(f));
    }
    const before = logicItemKind.getValue(creator, target);
    const rows: Array<AIPreviewRow> = [{ label: "if", before: before.expression, after: value.expression, status: !before.expression ? "added" : before.expression === value.expression ? "same" : "changed" }];
    const key = (a: any) => a.type + "#" + lower(a.target || a.setToName || a.gotoName || "");
    value.actions.forEach((a: any) => {
      const old = before.actions.filter((b: any) => key(b) === key(a))[0];
      rows.push({ label: "then", before: !!old ? actionText(creator, old) : undefined, after: actionText(creator, a), status: !old ? "added" : Helpers.isTwoValueEquals(old, a) ? "same" : "changed" });
    });
    before.actions.forEach((b: any) => { if (!value.actions.some((a: any) => key(a) === key(b))) rows.push({ label: "then", before: actionText(creator, b), status: "removed" }); });
    return { ok: findings.filter(f => f.severity === "error").length === 0, findings: findings, rows: rows, value: value };
  },
  write: (creator, target, value) => {
    const survey = creator.survey;
    const types = logicTypes(creator);
    const old = target.logicItem;
    // the old actions are cleared, then the new ones written: element actions set their property to the condition,
    // trigger actions create a trigger (an old trigger of the same type is reused, so its order stays)
    const oldTriggers: Array<any> = [];
    if (!!old) old.actions.forEach(a => {
      if (!a.logicType || !a.element) return;
      if (isTriggerType(a.logicType)) oldTriggers.push(a.element);
      else (<any>a.element)[a.logicType.propertyName] = "";
    });
    const reused: Array<any> = [];
    value.actions.forEach((a: any) => {
      const lt = types.filter(t => t.name === a.type)[0];
      if (!lt) return;
      if (isTriggerType(lt)) {
        let trigger: any = oldTriggers.filter(t => t.getType() === lt.baseClass && reused.indexOf(t) < 0)[0];
        if (!trigger) { trigger = Serializer.createClass(lt.baseClass); survey.triggers.push(trigger); }
        reused.push(trigger);
        triggerProps.forEach(p => { if (a[p] !== undefined) trigger[p] = a[p]; });
        trigger.expression = value.expression;
        return;
      }
      const el: any = findLogicTarget(survey, lt.baseClass, a.target);
      if (!!el) el[lt.propertyName] = value.expression;
    });
    oldTriggers.filter(t => reused.indexOf(t) < 0).forEach(t => { const i = survey.triggers.indexOf(t); if (i > -1) survey.triggers.splice(i, 1); });
  },
  examples: (creator, target) => !!target.logicItem ? ["aiex.exLogicAlsoRequire", "aiex.exLogicExplain"] : ["aiex.exLogicNew", "aiex.exLogicSkip"],
};

export const aiPropertyKinds: Array<IAIPropertyKindHandler> = [validatorsKind, maskKind, columnsKind, valueKind, itemValuesKind, textKind, logicItemKind];

// The handler of a kind: the plugin's registered property context of that kind (a developer may replace members
// or add a kind of their own), else the built-in handler.
export function getAIPropertyKind(kind: AIPropertyKind | string, creator?: SurveyCreatorModel, context?: any): IAIPropertyKindHandler {
  const builtIn = aiPropertyKinds.filter(k => k.kind === kind)[0];
  const plugin: any = getAIPlugin(creator);
  const def: any = !!context && context.propertyKind === kind ? context :
    !!plugin && !!plugin.contexts ? plugin.contexts.findByPropertyKind(kind) : undefined;
  if (!def) return builtIn;
  return {
    kind: <any>kind,
    fits: () => true,
    getValue: def.getValue || (!!builtIn ? builtIn.getValue : genericGetValue),
    getKindInfo: def.getKindInfo || (!!builtIn ? builtIn.getKindInfo : undefined),
    check: def.check || (!!builtIn ? builtIn.check : genericCheck),
    write: def.write || (!!builtIn ? builtIn.write : genericWrite),
    examples: !!builtIn ? builtIn.examples : () => [],
    needsVariables: def.needsVariables !== undefined ? def.needsVariables : !!builtIn && builtIn.needsVariables,
  };
}
// a custom kind without its own value handling: the property's JSON value as is
function genericGetValue(creator: SurveyCreatorModel, target: IAIPropertyTarget): any {
  const v = (<any>target.obj)[target.propertyName];
  return !!v && typeof v.toJSON === "function" ? v.toJSON() : Helpers.getUnbindValue(v);
}
function genericCheck(creator: SurveyCreatorModel, target: IAIPropertyTarget, value: any): IAIKindCheck {
  return { ok: true, findings: [], rows: [{ label: target.propertyName, before: short(genericGetValue(creator, target)), after: short(value), status: "changed" }], value: value };
}
function genericWrite(creator: SurveyCreatorModel, target: IAIPropertyTarget, value: any): void {
  (<any>target.obj)[target.propertyName] = value;
}
// The kind of a property shown in the property grid; conditions and expressions are the expression context's.
export function findAIPropertyKind(obj: Base, propertyName: string): IAIPropertyKindHandler {
  if (!obj || !obj.getType) return undefined;
  const prop = Serializer.findProperty(obj.getType(), propertyName);
  if (!prop || prop.type === "condition" || prop.type === "expression") return undefined;
  return aiPropertyKinds.filter(k => k.fits(obj, prop))[0];
}
export function getAIPropertyValueKey(creator: SurveyCreatorModel, target: IAIPropertyTarget): string {
  const k = getAIPropertyKind(target.kind, creator, target.context);
  return JSON.stringify(!!k ? k.getValue(creator, target) : null);
}
