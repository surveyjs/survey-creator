import { Base, Helpers, ItemValue, Question, Serializer, SurveyModel, SurveyVariablePresets } from "survey-core";
import { ISurveyCreatorOptions, settings } from "../creator-settings";
import { SurveyHelper } from "../survey-helper";
import { getConditionQuestionKey, isInnerQuestion, isQuestionHidden } from "../utils/data-path";
import { isPlainRecord } from "../utils/plain-value";
import type { ConditionEditor } from "./condition-survey";

// Lives apart from condition-survey.ts: the expression assistant reads these, and condition-survey.ts
// imports the expression assistant, so importing them from there closed an import cycle. The editor
// comes in as a type only, which does not.

// The runtime variable names a condition can read, besides the questions and the calculated values:
// shared by the condition editor and the expression check, so the check accepts exactly the names
// the editor offers.
// The design survey never runs a preset, so the variables a host injects at runtime (issue #7982)
// are not on it: they come from the creator's container. The definition names them; a container
// with presets and no definition still tells which names the host uses - the keys of every
// preset - so those are the fallback. Whichever preset Preview runs, and whether any does, the
// designer sees the same set: a rule is written against a variable, not against a value.
// The survey's own variables come first, in the lower-cased spelling setVariable gives them, and
// a container name that only differs by case is the same variable and is not listed twice.
// These are the root keys the host sets ("users"): what the linter is told it knows.
export function getConditionVariableNames(survey: SurveyModel, model: SurveyVariablePresets): Array<string> {
  return listConditionVariables(survey, getHostVariables(model, false));
}
// The same variables as the condition editor lists them: an object variable by its fields
// ("users.tier", "users.name"), each edited with its own definition question.
export function getConditionVariablePaths(survey: SurveyModel, model: SurveyVariablePresets): Array<string> {
  return listConditionVariables(survey, getHostVariables(model, true));
}
// A host variable's name ("users.tier", or "role") and the root key the host sets it under ("users").
export interface IHostVariable { name: string, root: string }
export function getHostVariables(model: SurveyVariablePresets, byPaths: boolean): Array<IHostVariable> {
  if (!model) return [];
  const names = byPaths ? model.getVariablePaths() : model.getVariableNames();
  if (names.length === 0 && !model.hasDefinition) return getPresetVariables(model, byPaths);
  // a definition declares no root key with a dot in it, so a path's first segment is its root key
  return names.map(name => ({ name: name, root: name.split(".")[0] }));
}
// The keys of every preset. byPaths: a value with fields is listed by its leaves ("users.tier");
// a scalar, an array, a Date or an empty {} is one value and is listed by its key. A field key that is
// empty or holds a dot is no path segment a reference can spell, so it is not listed.
function getPresetVariables(model: SurveyVariablePresets, byPaths: boolean): Array<IHostVariable> {
  const res: Array<IHostVariable> = [];
  model.getPresetNames().forEach(presetName => {
    const variables = model.getPreset(presetName)?.variables;
    if (!variables) return;
    Object.keys(variables).forEach(root => {
      const names = byPaths ? getValuePaths(root, variables[root], []) : [root];
      names.forEach(name => {
        if (!res.some(item => item.name === name)) res.push({ name: name, root: root });
      });
    });
  });
  return res;
}
function getValuePaths(path: string, value: any, parents: Array<any>): Array<string> {
  const keys = isPlainRecord(value) && parents.indexOf(value) < 0 ? Object.keys(value).filter(key => !!key && key.indexOf(".") < 0) : [];
  if (keys.length === 0) return [path];
  const res: Array<string> = [];
  keys.forEach(key => getValuePaths(path + "." + key, value[key], parents.concat([value])).forEach(name => res.push(name)));
  return res;
}
// A host variable whose root key the survey sets itself is the survey's variable, and is not listed.
function listConditionVariables(survey: SurveyModel, hostVariables: Array<IHostVariable>): Array<string> {
  const res = survey.getVariableNames();
  const surveyKeys = res.map(name => name.toLowerCase());
  const known = [].concat(surveyKeys);
  hostVariables.forEach(variable => {
    const key = variable.name.toLowerCase();
    if (known.indexOf(key) >= 0 || surveyKeys.indexOf(variable.root.toLowerCase()) >= 0) return;
    known.push(key);
    res.push(variable.name);
  });
  return res;
}

// The entries the condition editor lists in its question selector: questions (and the paths into
// them, "matrix.row1.col1"), calculated values and runtime variables, with their display texts.
// Shared with the AI context of the expression assistant, so the AI is offered exactly what an author
// can pick. "editor" is the ConditionEditor when the list is built for one, and undefined when it is
// not (a request from a property grid title action) - onConditionGetQuestionList hands it to the
// host as options.editor. "questionsHash" collects the question behind each name; "getVariableQuestion"
// gives the question that edits the value of a variable or a calculated value.
export function buildConditionQuestionList(survey: SurveyModel, object: Base, propertyName: string, context: Question,
  options: ISurveyCreatorOptions, editor: ConditionEditor, questionsHash: { [name: string]: Question },
  getVariableQuestion: (name: string) => Question): Array<any> {
  if (!survey) return [];
  const res = [];
  const questions = survey.getAllQuestions();
  const isItemValueObject = isItemValue(object);
  const contextObject = getConditionContextObject(object);
  const scope = getConditionListScope(object, editor);
  let sortOrder = settings.logic.questionSortOrder;
  if (questions.length > 0) {
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      if (contextObject === question && !isItemValueObject) continue;
      if (isQuestionHidden(question, scope)) continue;
      const questionContext = contextObject ? contextObject : (!context || context === question);
      if (settings.logic.includeComplexQuestions && question.isContainer) {
        const name = isInnerQuestion(question) ? getConditionQuestionKey(question, scope) : question.name;
        res.push({ question: question, name: name, text: question.title });
      }
      const start = res.length;
      question.addConditionObjectsByContext(res, questionContext);
      renameInnerQuestionEntries(res, start, question, scope);
    }
    mergeSelectBasedQuestions(res);
    removeEntriesByValueName(res);
  }

  const variableNames: Array<any> = getConditionVariablePaths(survey, options?.variablePresetsModel);
  addSurveyCalculatedValues(survey, variableNames);
  sortOrder = options.onConditionQuestionsGetListCallback(propertyName, <any>object, editor, res, variableNames);

  const innerTexts = getInnerEntryTexts(res, options, scope);
  for (let i = 0; i < res.length; i++) {
    res[i].value = res[i].name;
    let question = !!res[i].question ? res[i].question : res[i];
    let text = res[i].text;
    //An item is a path to a question ("matrix.row1.col1"), not the question itself, so the default
    //text cannot be derived from the question. Both the name and the title path are built already
    if (!options.useElementTitles) {
      text = res[i].name;
      text = isInnerQuestion(question) ? innerTexts[i] : getTopEntryText(text, question);
    }
    res[i].text = options.getObjectDisplayName(question, "condition-editor", "condition", text);
    const hashKey = res[i].name;
    if (!questionsHash[hashKey] || question.name === hashKey) {
      questionsHash[hashKey] = question;
    }
  }

  addValuesIntoConditionQuestions(variableNames, res, questionsHash, getVariableQuestion);
  if (sortOrder === "asc") {
    SurveyHelper.sortItems(res);
  }
  return res;
}
// The element the rule's variables resolve in: an inner question is listed by the name that reaches it from there.
export function getConditionListScope(object: Base, editor: ConditionEditor): Base {
  return !!editor ? editor.getScopeElement() : getConditionContextObject(object);
}
// Nested data (survey-library #12233): an inner question's value name is no key of the survey data, so {town} is
// not found at the root. Its entries are the variable that reaches it from the rule's owner instead ({street}
// inside address, {address.town} elsewhere). The text shows the question's name for its own key, the last segment
// ("address.city" for city with valueName "town"), as a top-level entry shows "q1" for {val1}.
function getInnerEntryNaming(question: Question, scope: Base): { valueName: string, key: string, textKey: string } {
  const valueName = question.getValueName();
  const key = getConditionQuestionKey(question, scope);
  const ownKeyStart = key.length - valueName.length;
  const isOwnKeyLast = valueName !== question.name && ownKeyStart >= 0 && key.substring(ownKeyStart) === valueName && (ownKeyStart === 0 || key[ownKeyStart - 1] === ".");
  return { valueName: valueName, key: key, textKey: isOwnKeyLast ? key.substring(0, ownKeyStart) + question.name : key };
}
// survey-core lists the records of a dynamic panel or a matrix inside a nesting container by their variable from the
// root ({address.pd[0].x}); every other entry by the value name. Both start the text that reaches them from scope.
function renameInnerQuestionEntries(res: Array<any>, start: number, question: Question, scope: Base): void {
  const naming = getInnerEntryNaming(question, scope);
  const rootKey = isInnerQuestion(question) ? getConditionQuestionKey(question) : "";
  for (let i = start; i < res.length; i++) {
    const name: string = res[i].name;
    if (!!rootKey && isEntryOf(name, rootKey)) {
      res[i].name = naming.key + name.substring(rootKey.length);
    } else if (res[i].question === question && isEntryOf(name, naming.valueName)) {
      res[i].name = naming.key + name.substring(naming.valueName.length);
    }
  }
}
// runs after the host's onConditionQuestionsGetList: an entry the host renamed shows its name
function getInnerEntryText(name: string, question: Question, scope: Base): string {
  const naming = getInnerEntryNaming(question, scope);
  return isEntryOf(name, naming.key) ? naming.textKey + name.substring(naming.key.length) : name;
}
function getTopEntryText(name: string, question: any): string {
  const valueName = question.valueName;
  return !!valueName && name.indexOf(valueName) == 0 ? name.replace(valueName, question.name) : name;
}
// Two containers can share a key (an address split across two pages), and an inner kind can show the text of a
// top-level kind: an inner entry whose text is not unique shows its data path from the root instead.
function getInnerEntryTexts(res: Array<any>, options: ISurveyCreatorOptions, scope: Base): { [index: number]: string } {
  const texts: { [index: number]: string } = {};
  if (options.useElementTitles) return texts;
  const counts: { [text: string]: number } = {};
  for (let i = 0; i < res.length; i++) {
    const question = res[i].question;
    if (!question) continue;
    const text = isInnerQuestion(question) ? getInnerEntryText(res[i].name, question, scope) : getTopEntryText(res[i].name, question);
    if (isInnerQuestion(question)) texts[i] = text;
    counts[text] = (counts[text] || 0) + 1;
  }
  for (const i in texts) {
    if (counts[texts[i]] > 1) texts[i] = getRootEntryName(res[i].name, res[i].question, scope);
  }
  return texts;
}
function getRootEntryName(name: string, question: Question, scope: Base): string {
  const key = getConditionQuestionKey(question, scope);
  return isEntryOf(name, key) ? getConditionQuestionKey(question) + name.substring(key.length) : name;
}
// "name" is the variable "prefix" itself or a path into it ("prefix.r1", "prefix[0].x")
function isEntryOf(name: string, prefix: string): boolean {
  if (typeof name !== "string" || !prefix || name.indexOf(prefix) !== 0) return false;
  const nextCh = name[prefix.length];
  return nextCh === undefined || nextCh === "." || nextCh === "[";
}
function isItemValue(object: Base): boolean {
  return !!object && object.isDescendantOf("itemvalue");
}
export function getConditionContextObject(object: Base): Base {
  if (isItemValue(object)) {
    const res: any = (<ItemValue><any>object).locOwner;
    if (!!res && res.getType) {
      if (!!res.locOwner && res.locOwner.isDescendantOf("matrixdropdowncolumn"))
        return res.locOwner;
      return res;
    }
  }
  return object;
}
function addValuesIntoConditionQuestions(values: Array<any>, res: Array<any>, questionsHash: { [name: string]: Question },
  getVariableQuestion: (name: string) => Question) {
  for (let i = 0; i < values.length; i++) {
    let name = !!values[i].name ? values[i].name : values[i];
    // A host variable the definition describes is edited with the definition's own question - a
    // dropdown with its choices, a number box with its range - rather than the plain text box a
    // calculated value gets: the definition is where the host said what values the variable takes.
    const question = getVariableQuestion(name);
    questionsHash[name] = question;
    res.push({
      value: name,
      text: name,
      question: question
    });
  }
}
function addSurveyCalculatedValues(survey: SurveyModel, names: Array<any>) {
  survey.calculatedValues.forEach(item => {
    const index = names.indexOf(item.name.toLowerCase());
    if (index > -1) {
      names.splice(index, 1);
    }
    names.push(item.name);
  });
}
function mergeSelectBasedQuestions(res: Array<any>): void {
  const selectBaseHash = {};
  for (let i = 0; i < res.length; i++) {
    if (res[i].context) continue;
    const q: Question = res[i].question;
    // an inner question keeps its own entries: they are named from the rule's owner
    if (isInnerQuestion(q)) continue;
    if (q.isDescendantOf("selectbase")) {
      const valueName = q.getFilteredName();
      let qs = selectBaseHash[valueName];
      if (!selectBaseHash[valueName]) {
        qs = [];
        selectBaseHash[valueName] = qs;
      }
      if (qs.length === 0 || qs[0].getType() === q.getType()) {
        qs.push(q);
      }
    }
  }
  for (const valueName in selectBaseHash) {
    const qs = selectBaseHash[valueName];
    if (qs.length < 2) continue;
    replaceQuestions(res, qs);
  }
}
function removeEntriesByValueName(res: Array<any>): void {
  const nameHash: any = {};
  for (let i = 0; i < res.length; i++) {
    const q: Question = res[i].question;
    if (q && !q.valueName) {
      nameHash[res[i].name] = q;
    }
  }
  for (let i = res.length - 1; i >= 0; i--) {
    const q: Question = res[i].question;
    const nameQuestion = nameHash[res[i].name];
    if (q && !!q.valueName && !!nameQuestion && q.parentQuestion === nameQuestion.parentQuestion) {
      res.splice(i, 1);
    }
  }
}
function replaceQuestions(res: Array<any>, arr: Array<Question>): void {
  const json = arr[0].toJSON();
  json.type = arr[0].getType();
  if (!json.choices) {
    json.choices = [];
  }
  for (let i = 1; i < arr.length; i++) {
    mergeSelectBasedTwoQuestions(arr[0], arr[i], json);
  }
  const question = Serializer.createClass(json.type, json);
  for (let i = 0; i < arr.length; i++) {
    mergeChoices(question, arr[i]);
  }
  for (let i = res.length - 1; i >= 0; i--) {
    const item = res[i];
    const index = arr.indexOf(item.question);
    if (index > 0) {
      res.splice(i, 1);
    } else if (index === 0) {
      item.question = question;
    }
  }
}
function mergeSelectBasedTwoQuestions(q1: Question, q2: Question, json: any): void {
  const js = q2.toJSON();
  for (let key in js) {
    if (Helpers.isValueEmpty(json[key])) {
      json[key] = js[key];
    }
  }
}
function mergeChoices(q1: Question, q2: Question): void {
  for (let i = 0; i < q2.choices.length; i++) {
    const choice = q2.choices[i];
    if (!ItemValue.getItemByValue(q1.choices, choice.value)) {
      q1.choices.push(new ItemValue(choice.value, choice.text));
    }
  }
}
