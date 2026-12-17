import {
  FunctionFactory, IElement, IExpressionContextOperator, IFunctionParameter, IFunctionRegistration, Question, getConditionOperatorNames,
  getExpressionFunctions, getExpressionOperators, getExpressionScopePrefix, isQuestionTypeInList, settings as surveySettings
} from "survey-core";
import { editorLocalization, getLocString } from "../editorLocalization";
import { buildConditionQuestionList } from "../property-grid/condition-question-list";
import { creatorInternalFunctions, getCellChoices, getMatrixEntryCellQuestion, isItemConditionSite } from "../expression-assistant/expression-context";
import {
  getElementPropertyPrefix, getExpressionOperatorSpellings, getTokenVariableName, getVariableDelimiters, IExpressionOperatorSpellings, IExpressionToken, isWordSpelling
} from "./expression-tokens";
import {
  IExpressionEditorOwner, IExpressionFunctionDescription, IExpressionSignatureHelp, IExpressionSuggestion
} from "./expression-editor-types";
import { ICaretContext } from "./expression-caret";

export interface ISuggestionEntry {
  item: IExpressionSuggestion;
  // lower-cased texts the filter matches
  keys: Array<string>;
  // lower-cased texts the toolbar's pickers match, when they differ from keys: a variable's name and title,
  // a function's name and description. The suggestions at the caret match keys only.
  pickerKeys?: Array<string>;
  // a variable: its name, without the delimiters
  name?: string;
}

interface IFunctionInfo {
  registration: IFunctionRegistration;
  // survey-core's signature: the signature hint shows it. The row shows the name only, as the picker's does.
  signature: string;
  entry: ISuggestionEntry;
}

const maxSuggestionCount = 50;

// the suggestions' icons: the function one is the Insert function button's
export const expressionFunctionIconName = "icon-toolbox-expression-24x24";
export const expressionOperatorIconName = "icon-expression-operator-24x24";

// A parameter as survey-core's getSignature (ai/expression-context.ts) writes it in the functions' signatures.
// A copy until survey-core exports a formatter.
function formatParameter(p: IFunctionParameter): string {
  return (p.isRest ? "..." : "") + p.name + (p.optional ? "?" : "") + (!!p.type ? ": " + p.type : "");
}

// The names, functions, operators and values the editor suggests, read from the survey and survey-core.
// They are read on first use and kept until release(). The model's rule for when it releases them is next to
// its releaseLists().
export class ExpressionSuggestionSource {
  private spellingsValue: IExpressionOperatorSpellings;
  private variableEntries: Array<ISuggestionEntry>;
  private variableQuestions: { [name: string]: Question };
  private elementEntries: Array<ISuggestionEntry>;
  private functionEntries: Array<ISuggestionEntry>;
  // name -> registration and entry; function names are case-sensitive, as in FunctionFactory.hasFunction.
  // A map with no prototype: "toString" or "constructor" is not a function here.
  private functions: { [name: string]: IFunctionInfo };
  private identifierEntries: Array<ISuggestionEntry>;
  private operatorsValue: Array<IExpressionContextOperator>;
  // per variable name, lower-cased: its operators and its raw choice values
  private variableOperators: { [name: string]: Array<ISuggestionEntry> };
  private variableChoices: { [name: string]: Array<{ value: any, text: string }> };

  constructor(private owner: IExpressionEditorOwner) {
  }
  public release(): void {
    this.spellingsValue = undefined;
    this.variableEntries = undefined;
    this.variableQuestions = undefined;
    this.elementEntries = undefined;
    this.functionEntries = undefined;
    this.functions = undefined;
    this.identifierEntries = undefined;
    this.operatorsValue = undefined;
    this.variableOperators = undefined;
    this.variableChoices = undefined;
  }
  // every operator spelling the parser reads: the tokenizer's table
  public get spellings(): IExpressionOperatorSpellings {
    if (!this.spellingsValue)this.spellingsValue = getExpressionOperatorSpellings();
    return this.spellingsValue;
  }
  // The items of a context's list, filtered by the text typed there
  public getItems(context: ICaretContext): Array<IExpressionSuggestion> {
    if (context.kind === "variables") return filterEntries(this.getVariableEntries(), context.filter);
    if (context.kind === "elements") return filterEntries(this.getElementEntries(), context.filter);
    if (context.kind === "identifiers") return filterEntries(this.getIdentifierEntries(), context.filter);
    if (context.kind === "operators") return filterEntries(this.getOperatorEntries(context.variable), context.filter);
    return filterEntries(this.getValueEntries(context), context.filter);
  }
  public getVariableNames(): Array<string> {
    return this.getVariableEntries().map(e => e.name);
  }
  public getFunctionNames(): Array<string> {
    return this.getFunctionEntries().map(e => e.item.title);
  }

  public getVariableEntries(): Array<ISuggestionEntry> {
    if (!this.variableEntries)this.buildVariables();
    return this.variableEntries;
  }
  // The question that holds the variable's value: a matrix entry ({row.col}, {m[0].col}) names the
  // matrix in the condition list, its value is the column's cell
  private getVariableQuestion(token: IExpressionToken): Question {
    const question = this.getEntryQuestion(token);
    return getMatrixEntryCellQuestion(question, getTokenVariableName(token)) || question;
  }
  private getEntryQuestion(token: IExpressionToken): Question {
    if (!this.variableQuestions)this.buildVariables();
    return this.variableQuestions[getTokenVariableName(token).toLowerCase()];
  }
  private buildVariables(): void {
    const owner = this.owner;
    const options = owner.options;
    const hash: { [name: string]: Question } = {};
    const entries = buildConditionQuestionList(owner.survey, owner.obj, owner.propertyName, null, options, undefined, hash,
      (name: string) => options?.variablePresetsModel?.getVariableQuestion(name));
    const delimiters = getVariableDelimiters();
    const res: Array<ISuggestionEntry> = [];
    const createEntry = (name: string, title: string, titlePath: string, question?: Question): ISuggestionEntry => {
      const item: IExpressionSuggestion = { id: "variable:" + name, title: title || name, insertText: delimiters.start + name + delimiters.end, kind: "variable" };
      if (item.title !== name) item.detail = name;
      const pickerKeys = [name.toLowerCase()];
      if (!!titlePath && titlePath !== name) {
        item.variableTitle = titlePath;
        item.variableTitleOwner = question || owner.survey;
        pickerKeys.push(titlePath.toLowerCase());
      }
      return { item: item, keys: [item.title.toLowerCase(), name.toLowerCase()], pickerKeys: pickerKeys, name: name };
    };
    if (isItemConditionSite(owner.obj, owner.propertyName)) {
      res.push(createEntry(getExpressionScopePrefix("item"), undefined, undefined));
    }
    entries.forEach(entry => {
      if (!entry.value) return;
      res.push(createEntry(entry.value, entry.text, entry.titlePath, entry.question));
    });
    this.variableEntries = res;
    this.variableQuestions = {};
    Object.keys(hash).forEach(name => this.variableQuestions[name.toLowerCase()] = hash[name]);
  }

  // The names an element property reference starts with ({$survey.title}, {$page1.visible}, {$q1.isRequired}):
  // the survey, then its pages, panels and questions in the order they go. survey-core finds a question's
  // nested elements and a dynamic panel's template elements through the question, not by name.
  public getElementEntries(): Array<ISuggestionEntry> {
    if (!this.elementEntries)this.buildElements();
    return this.elementEntries;
  }
  private buildElements(): void {
    const survey = this.owner.survey;
    const delimiters = getVariableDelimiters();
    const start = delimiters.start + getElementPropertyPrefix();
    const res: Array<ISuggestionEntry> = [];
    const names: { [name: string]: boolean } = {};
    // "{$q1.}" with the caret after the dot, where the property goes
    const add = (name: string) => {
      const key = (name || "").toLowerCase();
      if (!key || names[key]) return;
      names[key] = true;
      const insertText = start + name + "." + delimiters.end;
      const item: IExpressionSuggestion = {
        id: "element:" + name, title: name, insertText: insertText, kind: "element", caretOffset: insertText.length - delimiters.end.length
      };
      res.push({ item: item, keys: [key] });
    };
    const addElements = (elements: Array<IElement>) => {
      (elements || []).forEach(el => {
        add(el.name);
        if (el.isPanel) addElements((<any>el).elements);
      });
    };
    add(surveySettings.expressionVariables.survey);
    if (!!survey) {
      survey.pages.forEach(page => {
        add(page.name);
        addElements(page.elements);
      });
    }
    this.elementEntries = res;
  }

  public getFunctionEntries(): Array<ISuggestionEntry> {
    if (!this.functionEntries)this.buildFunctions();
    return this.functionEntries;
  }
  private getFunction(name: string): IFunctionInfo {
    if (!this.functions)this.buildFunctions();
    return this.functions[name || ""];
  }
  // survey-core lists the functions with their signatures; the registrations hold their parameters.
  // A function registered with visible: false is in the map, for the signature hint of a call an expression already has, but not
  // in the entries: the suggestions, the picker and the Did you mean fixes do not offer it.
  private buildFunctions(): void {
    const registrations: { [name: string]: IFunctionRegistration } = {};
    FunctionFactory.Instance.getRegistrations().forEach(reg => registrations[reg.name] = reg);
    this.functions = Object.create(null);
    this.functionEntries = [];
    getExpressionFunctions(creatorInternalFunctions).forEach(fn => {
      const reg = registrations[fn.name];
      const hasNoParameters = !!reg && Array.isArray(reg.parameters) && reg.parameters.length === 0;
      const item: IExpressionSuggestion = {
        id: "function:" + fn.name, title: fn.name, insertText: fn.name + "()", kind: "function",
        caretOffset: fn.name.length + (hasNoParameters ? 2 : 1), iconName: expressionFunctionIconName
      };
      const functionDescription = createFunctionDescription(fn.name, reg, fn.description);
      // nothing to describe but the name: no details
      if (!!functionDescription.signature || !!functionDescription.description) item.functionDescription = functionDescription;
      const pickerKeys = [fn.name.toLowerCase()];
      if (!!fn.description) pickerKeys.push(fn.description.toLowerCase());
      const entry: ISuggestionEntry = { item: item, keys: [fn.name.toLowerCase()], pickerKeys: pickerKeys };
      this.functions[fn.name] = { registration: reg, signature: fn.signature, entry: entry };
      if (!reg || reg.visible !== false)this.functionEntries.push(entry);
    });
  }
  // The help for a call of the function name, with the caret in its parameter parameterIndex
  public getSignatureHelp(name: string, parameterIndex: number): IExpressionSignatureHelp {
    // a name that is not registered, or is the creator's own, reads no lists. hasFunction is a plain-object
    // lookup, so "toString" passes it; the map below has no such name.
    if (!FunctionFactory.Instance.hasFunction(name) || creatorInternalFunctions.indexOf(name) > -1) return undefined;
    const fn = this.getFunction(name);
    const reg = !!fn ? fn.registration : undefined;
    if (!reg) return undefined;
    const parameters = Array.isArray(reg.parameters) ? reg.parameters.map(p => ({ ...p })) : [];
    let index = parameterIndex;
    const last = parameters[parameters.length - 1];
    if (!!last && last.isRest && index >= parameters.length) index = parameters.length - 1;
    const res: IExpressionSignatureHelp = {
      name: reg.name, signature: !!fn.signature ? fn.signature : reg.name + "()", parameters: parameters,
      parameterTexts: parameters.map(p => formatParameter(p)), parameterIndex: index
    };
    // survey-core's signature has no return type when the parameters aren't described
    if (Array.isArray(reg.parameters) && !!reg.returnType) res.returnType = reg.returnType;
    if (!!reg.description) res.description = reg.description;
    return res;
  }

  public getIdentifierEntries(): Array<ISuggestionEntry> {
    if (!this.identifierEntries) {
      const res = [].concat(this.getFunctionEntries());
      this.getOperators().forEach(op => {
        const word = op.spellings.filter(s => isWordSpelling(s))[0];
        if (!word) return;
        res.push(this.createOperatorEntry(op, word));
      });
      ["true", "false"].forEach(word => {
        res.push({ item: { id: "keyword:" + word, title: word, insertText: word, kind: "keyword" }, keys: [word] });
      });
      this.identifierEntries = res;
    }
    return this.identifierEntries;
  }
  private getOperators(): Array<IExpressionContextOperator> {
    if (!this.operatorsValue)this.operatorsValue = getExpressionOperators();
    return this.operatorsValue;
  }
  private createOperatorEntry(op: IExpressionContextOperator, spelling: string): ISuggestionEntry {
    const item: IExpressionSuggestion = {
      id: "operator:" + op.name, title: spelling, insertText: spelling + " ", kind: "operator", iconName: expressionOperatorIconName
    };
    const description = editorLocalization.getString("op." + op.name);
    if (!!description && description !== "op." + op.name) item.description = description;
    return { item: item, keys: op.spellings.map(s => s.toLowerCase()) };
  }
  // The operators the question of the variable takes; every operator for an unknown variable
  private getOperatorEntries(variable: IExpressionToken): Array<ISuggestionEntry> {
    if (!this.variableOperators)this.variableOperators = {};
    const key = getTokenVariableName(variable).toLowerCase();
    if (!this.variableOperators[key])this.variableOperators[key] = this.createOperatorEntries(variable);
    return this.variableOperators[key];
  }
  private createOperatorEntries(variable: IExpressionToken): Array<ISuggestionEntry> {
    const question = this.getVariableQuestion(variable);
    const type = !!question && !!question.getType ? question.getType() : undefined;
    const conditionOperators = getConditionOperatorNames();
    const options = this.owner.options;
    return this.getOperators().filter(op => {
      if (op.name === "negate") return false;
      let res = isQuestionTypeInList(type, op.questionTypes);
      if (!!question && !!options && conditionOperators.indexOf(op.name) > -1) {
        res = options.isConditionOperatorEnabled(getTokenVariableName(variable), question, op.name, res);
      }
      return res;
    }).map(op => this.createOperatorEntry(op, op.spellings[0]));
  }

  // The items are made on each call: quoting and the brackets depend on the caret. The choices are
  // read once per list.
  private getValueEntries(context: ICaretContext): Array<ISuggestionEntry> {
    if (!this.variableChoices)this.variableChoices = {};
    const key = getTokenVariableName(context.variable).toLowerCase();
    if (!this.variableChoices[key])this.variableChoices[key] = this.getVariableChoices(context.variable);
    const values = this.variableChoices[key];
    const listed = context.listedValues || [];
    return values.filter(choice => listed.indexOf(String(choice.value).toLowerCase()) < 0).map(choice => {
      const valueText = String(choice.value);
      const quoted = quoteValue(choice.value);
      const title = !!choice.text ? String(choice.text) : valueText;
      const item: IExpressionSuggestion = {
        id: "value:" + valueText, title: title, insertText: context.wrapInArray ? "[" + quoted + "]" : quoted, kind: "value"
      };
      if (context.wrapInArray) item.caretOffset = item.insertText.length - 1;
      if (title !== valueText && title !== quoted) item.detail = quoted;
      return { item: item, keys: [title.toLowerCase(), valueText.toLowerCase()] };
    });
  }
  private getVariableChoices(variable: IExpressionToken): Array<{ value: any, text: string }> {
    const question: any = this.getVariableQuestion(variable);
    if (!question || !question.getType) return [];
    let values: Array<{ value: any, text: string }> = [];
    if (question.getType() === "boolean") {
      values = [question.valueTrue, question.valueFalse].map((val, index) => {
        const value = val !== undefined && val !== null && val !== "" ? val : index === 0;
        return { value: value, text: String(value) };
      });
    } else {
      values = getCellChoices(this.getEntryQuestion(variable), question) || [];
    }
    return values;
  }
}

// Case-insensitive "contains", prefix matches first, at most maxSuggestionCount items
export function filterEntries(entries: Array<ISuggestionEntry>, filter: string): Array<IExpressionSuggestion> {
  return matchEntries(entries, filter, e => e.keys, maxSuggestionCount).map(e => e.item);
}
// The toolbar's pickers: their own keys, and every match - the user cannot see that a list was cut
export function filterPickerEntries(entries: Array<ISuggestionEntry>, filter: string): Array<ISuggestionEntry> {
  return matchEntries(entries, filter, e => e.pickerKeys || e.keys, entries.length);
}
function matchEntries(entries: Array<ISuggestionEntry>, filter: string, getKeys: (e: ISuggestionEntry) => Array<string>,
  maxCount: number): Array<ISuggestionEntry> {
  const text = (filter || "").toLowerCase();
  if (!text) return entries.slice(0, maxCount);
  const prefixed: Array<ISuggestionEntry> = [];
  const contained: Array<ISuggestionEntry> = [];
  for (let i = 0; i < entries.length && prefixed.length < maxCount; i++) {
    const keys = getKeys(entries[i]);
    if (keys.some(k => k.indexOf(text) === 0)) prefixed.push(entries[i]);
    else if (keys.some(k => k.indexOf(text) > 0)) contained.push(entries[i]);
  }
  return prefixed.concat(contained).slice(0, maxCount);
}

// A function's signature, description, parameters and result. A registration with no parameters array (a
// function registered the legacy way, FunctionFactory.Instance.register(name, func)) has unknown parameters:
// no signature, as survey-core's getSignature gives none.
function createFunctionDescription(name: string, reg: IFunctionRegistration, description: string): IExpressionFunctionDescription {
  const hasParameters = !!reg && Array.isArray(reg.parameters);
  const parameters = hasParameters ? reg.parameters : [];
  const res: IExpressionFunctionDescription = {
    name: name,
    parameters: parameters.map(p => {
      const param: { name: string, text: string, description?: string } = { name: p.name, text: formatParameter(p) };
      if (!!p.description) param.description = p.description;
      return param;
    })
  };
  if (hasParameters) res.signature = name + "(" + parameters.map(p => formatParameter(p)).join(", ") + ")";
  if (!!description) res.description = description;
  if (!!reg && !!reg.returnType) {
    res.returnType = reg.returnType;
    res.resultText = getLocString("ed.expressionFunctionReturns")["format"](reg.returnType);
  }
  return res;
}

// survey-core's string literals know only the \' and \" escapes; any other backslash is a literal
// character, so backslashes must not be escaped (a\b would read back as a\\b)
function quoteValue(value: any): string {
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "'" + String(value).split("'").join("\\'") + "'";
}
