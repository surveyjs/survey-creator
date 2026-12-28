import { Base, IElement, ISurveyElement, PageModel, PanelModelBase, Question, SurveyElement, SurveyModel } from "survey-core";
import { ISurveyCreatorOptions } from "./creator-settings";
import { SurveyHelper } from "./survey-helper";
import { SurveyLogic } from "./components/tabs/logic";

// What the generator needs from the creator. The creator builds it from closures.
export interface IElementNameGeneratorOwner {
  readonly survey: SurveyModel;
  readonly creatorOptions: ISurveyCreatorOptions;
  // Fires the creator's onGenerateNewName, with the creator as the sender.
  fireGenerateNewName(options: { element: Base, name: string }): void;
  createSurvey(json: any, reason: string, callback: (survey: SurveyModel) => void): SurveyModel;
}

// Picks a unique name for a page, panel, question or calculated value before it joins the survey. Each path keeps
// its own rule:
// - generateUniqueName: a question added to the survey or moved to another name scope, a name typed by the user.
//   Trimmed and case-insensitive, against the name scope (SurveyHelper.getNameScope); a taken name is replaced by one
//   that is free in the whole survey. Fires onGenerateNewName.
// - setNewNames: an element from the toolbox or the clipboard (createNewElement). Exact case. The name is kept unless
//   a page / panel / question already has it (needsNewName); new names avoid all panels and questions. Renames the
//   element and everything in its name scope, and rewrites the expressions and value names inside it.
// - updateAddingSurvey: a survey merged by addCollectionItemsJson. Exact case, the names outside of the records only.
//   Renames the expressions that use the renamed questions and calculated values.
export class ElementNameGenerator {
  private newQuestions: Array<any> = [];
  private newPanels: Array<any> = [];
  private renamedQuestions: Array<{ oldName: string, newName: string }> = [];

  constructor(private owner: IElementNameGeneratorOwner) {}

  public generateUniqueName(el: Base, newName: string, scope: Question): string {
    const options = { element: el, name: newName, scope: scope, isDone: true };
    const list = [];
    do {
      this.generateUniqueNameCore(options);
      if (!options.isDone && list.indexOf(options.name) > -1) {
        options.name = this.checkForUniqueName(options);
        break;
      }
      list.push(options.name);
    } while(!options.isDone);
    return options.name;
  }
  private generateUniqueNameCore(options: any): void {
    options.name = this.checkForUniqueName(options);
    const evnOptions = { element: options.element, name: options.name };
    this.owner.fireGenerateNewName(evnOptions);
    if (options.name !== evnOptions.name) {
      options.name = evnOptions.name;
      options.name = this.checkForUniqueName(options);
      options.isDone = options.name === evnOptions.name;
    }
  }
  private checkForUniqueName(options: { element: Base, name: string, scope: Question }): string {
    const { element, scope } = options;
    return this.isNameUnique(element, options.name, scope) ? options.name : this.getFreeName(element, options.name, scope);
  }
  private getFreeName(element: Base, name: string, scope: Question): string {
    do {
      name = SurveyHelper.generateNewName(name);
    } while(!this.isNameUnique(element, name, scope) || !this.isNameUniqueInSurvey(element, name));
    return name;
  }
  // In the scope only, null is the survey without its records
  public isNameUnique(el: Base, newName: string, scope: Question): boolean {
    return this.isNameUniqueInArray(!!scope ? scope["columns"] : this.owner.survey.pages, el, newName) &&
      this.isNameUniqueInArray(this.getPanelsAndQuestions().filter(item => SurveyHelper.getNameScope(item) === scope), el, newName);
  }
  // In all scopes
  private isNameUniqueInSurvey(el: Base, newName: string): boolean {
    return this.isNameUniqueInArray(this.owner.survey.pages, el, newName) && this.isNameUniqueInArray(this.getPanelsAndQuestions(), el, newName);
  }
  private getPanelsAndQuestions(): Array<any> {
    return this.getAllPanels(false).concat(this.getAllQuestions(false));
  }
  public isNameUniqueInArray(
    elements: Array<any>,
    el: Base,
    newName: string
  ): boolean {
    if (!Array.isArray(elements)) return true;
    newName = newName.trim().toLowerCase();
    for (var i = 0; i < elements.length; i++) {
      if (elements[i] != el && elements[i].name.toLowerCase() == newName)
        return false;
    }
    return true;
  }
  // Replaces the names of an element and its content that the scope it moves to has already
  public updateMovingElement(element: any, scope: Question): boolean {
    let isChanged = false;
    const update = (el: any): void => {
      if (!SurveyHelper.isPanelOrQuestion(el)) return;
      // The content first: the collaboration journal reports the changes in the reverse order, and a peer finds
      // the content by the new name of the panel
      this.getElementsOfSameScope(el).forEach(update);
      if (!this.isNameUnique(el, el.name, scope)) {
        // onGenerateNewName can return a name that the scope the element is still in has
        const name = this.generateUniqueName(el, el.name, scope);
        el.name = this.isNameUniqueInSurvey(el, name) ? name : this.getFreeName(el, name, scope);
        isChanged = true;
      }
    };
    update(element);
    return isChanged;
  }
  // Without a Dynamic Panel template and a detail panel, they have names of their own
  private getElementsOfSameScope(element: any): Array<any> {
    return SurveyHelper.getElements(element).filter(el => SurveyHelper.getNameScope(el) !== element);
  }

  public getNewPageName(): string {
    return SurveyHelper.getNewPageName(this.owner.survey.pages);
  }
  // createNewElement's check: the element needs new names when its JSON has no name or its name is taken.
  public needsNewName(json: any, newElement: any): boolean {
    let needNewName = true;
    if (!!json.name) {
      if (newElement.isPage) {
        needNewName = !!this.owner.survey.getPageByName(newElement.name);
      } else {
        if (newElement.isPanel) {
          needNewName = this.getAllPanels(false).some(p => p.name === newElement.name);
        } else {
          needNewName = this.getAllQuestions(false).some(q => q.name === newElement.name);
        }
      }
    }
    return needNewName;
  }
  public setNewNames(element: ISurveyElement) {
    this.newQuestions = [];
    this.newPanels = [];
    this.renamedQuestions = [];
    this.setNewNamesCore(element);
    this.updateNewElementExpressions(element);
  }
  private updateNewElementExpressions(element: ISurveyElement) {
    if (this.renamedQuestions.length === 0) return;
    const survey = this.owner.createSurvey({}, "updateNewElementExpressions", (survey: SurveyModel): void => {
      survey.setDesignMode(true);
      if (element.isPage) {
        survey.addPage(<PageModel>element);
      } else {
        survey.addNewPage("p1");
        survey.pages[0].addElement(<IElement>element);
      }
    });
    const logic = new SurveyLogic(survey);
    this.renamedQuestions.forEach(({ oldName, newName }) => {
      logic.renameQuestion(oldName, newName, null);
      this.renameInCopyFromRecord(logic, oldName, newName);
    });
    // Once per question: a new name can be the old name of another question
    survey.getAllQuestions(false, true).forEach(q => {
      const renamed = this.renamedQuestions.filter(item => item.oldName === q["valueName"])[0];
      if (!!renamed && !SurveyHelper.getNameScope(q)) {
        q["valueName"] = renamed.newName;
      }
    });
  }
  // The questions of an element copied from a record read each other as {panel.q1} or {row.q1}
  private renameInCopyFromRecord(logic: SurveyLogic, oldName: string, newName: string): void {
    logic.items.concat(logic.invisibleItems).forEach(item => {
      ["panel.", "row."].forEach(prefix => {
        if (item.actions.every(action => !action.getNameScopeByPrefix(prefix))) {
          item.renameQuestion(prefix + oldName, prefix + newName, null);
        }
      });
    });
  }

  // The questions / panels of the survey and, with includeNewItems, of the element setNewNames renamed last.
  public getAllQuestions(includeNewItems: boolean = true): Array<any> {
    return this.getAllElements(false, includeNewItems);
  }
  public getAllPanels(includeNewItems: boolean = true): Array<any> {
    return this.getAllElements(true, includeNewItems);
  }
  private getAllElements(isPanel: boolean, includeNewItems: boolean): Array<any> {
    const els = SurveyHelper.getAllElements(this.owner.survey, isPanel);
    if (includeNewItems) {
      SurveyHelper.addElements(this.newPanels, isPanel, els);
      SurveyHelper.addElements(this.newQuestions, isPanel, els);
    }
    const res = [];
    els.forEach(el => {
      if (SurveyHelper.isPanelOrQuestion(el)) {
        res.push(el);
      }
    });
    return res;
  }
  public getNewName(type: string, isPanel?: boolean): string {
    if (type == "page") return this.getNewPageName();
    if (isPanel) return this.getNewPanelName();
    return this.getNewQuestionName();
  }
  private getNewQuestionName(): string {
    return SurveyHelper.getNewQuestionName(this.getAllQuestions().concat(this.getAllPanels()));
  }
  private getNewPanelName(): string {
    return SurveyHelper.getNewPanelName(this.getAllPanels().concat(this.getAllQuestions()));
  }
  private setNewNamesCore(element: ISurveyElement) {
    var elType = element["getType"]();
    var newName = this.getNewName(elType, element.isPanel);
    if (newName != element.name) {
      if (element.isQuestion && !!element.name) {
        this.renamedQuestions.push({ oldName: element.name, newName });
      }
      element.name = newName;
    }
    if (element.isPanel || element.isPage) {
      if (element.isPanel) {
        this.newPanels.push(element);
      }
      var panel = <PanelModelBase>(<any>element);
      panel.elements.forEach(el => this.setNewNamesCore(el));
    } else {
      this.newQuestions.push(element);
      //Nested elements: questions inside choices.
      //Columns and multiple text items are filtered out - they are not questions/panels and keep their names.
      this.getElementsOfSameScope(element).forEach(el => {
        if (SurveyHelper.isPanelOrQuestion(el)) {
          this.setNewNamesCore(el);
        }
      });
    }
  }

  // Renames the pages, panels, questions and calculated values of a survey that addCollectionItemsJson merges, where
  // the designer survey has their names.
  public updateAddingSurvey(survey: SurveyModel): void {
    this.updateAddingPages(survey);
    this.updateAddingPanels(survey);
    this.updateAddingQuestions(survey);
    this.updateAddingCalculatedValules(survey);
  }
  private updateAddingPages(survey: SurveyModel): void {
    this.updateAddingElements(survey, survey.pages, this.owner.survey.pages,
      (el: SurveyElement, allElements: Array<SurveyElement>): void => {
        el.name = SurveyHelper.getNewPageName(allElements);
      });
  }
  private updateAddingExistingElements(): Array<SurveyElement> {
    return [].concat(this.owner.survey.getAllQuestions(false, true)).concat(this.owner.survey.getAllPanels());
  }
  private updateAddingPanels(survey: SurveyModel): void {
    this.updateAddingElements(survey, <any>survey.getAllPanels(), this.updateAddingExistingElements(),
      (el: SurveyElement, allElements: Array<SurveyElement>): void => {
        el.name = SurveyHelper.getNewPanelName(allElements);
      });
  }
  private updateAddingQuestions(survey: SurveyModel): void {
    const logic = new SurveyLogic(survey, this.owner.creatorOptions);
    this.updateAddingElements(survey, survey.getAllQuestions(false, true), this.updateAddingExistingElements(),
      (el: SurveyElement, allElements: Array<SurveyElement>): void => {
        const oldName = el.name;
        el.name = SurveyHelper.getNewQuestionName(allElements);
        logic.renameQuestion(oldName, el.name, null);
      });
  }
  private updateAddingCalculatedValules(survey: SurveyModel): void {
    const logic = new SurveyLogic(survey, this.owner.creatorOptions);
    this.updateAddingElements(survey, <any>survey.calculatedValues, <any>this.owner.survey.calculatedValues,
      (el: SurveyElement, allElements: Array<SurveyElement>): void => {
        const oldName = el.name;
        el.name = SurveyHelper.getNewName(allElements, "var");
        logic.renameQuestion(oldName, el.name, null);
      });
  }
  private updateAddingElements(survey: SurveyModel, changingElements: Array<SurveyElement>,
    existingElements: Array<SurveyElement>, onChange: (element: SurveyElement, allElements: Array<SurveyElement>) => void): void {
    const elementsToChange = [];
    const hash = {};
    // The names inside the added records don't meet the ones of the designer survey
    const isInSurveyScope = (el: SurveyElement): boolean => !!el.name && !SurveyHelper.getNameScope(el);
    existingElements.forEach(el => {
      if (isInSurveyScope(el)) {
        hash[el.name] = el;
      }
    });
    changingElements.forEach(el => {
      if (isInSurveyScope(el) && !!hash[el.name]) {
        elementsToChange.push(el);
      }
    });
    const allElements = existingElements.concat(changingElements);
    elementsToChange.forEach(el => {
      onChange(el, allElements);
    });
  }
}
