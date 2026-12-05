import { Base, ItemValue, LocalizableString } from "survey-core";
import { ISurveyCreatorOptions } from "../../creator-settings";

// The creator members the translation models call beyond ISurveyCreatorOptions: following the creator's readOnly
// state, and the inline editing of the side-by-side form view. The translation plugin passes the creator itself as
// the options.
export interface ITranslationCreatorOptions extends ISurveyCreatorOptions {
  registerFunctionOnPropertyValueChanged(name: string, func: any, key: string): void;
  unRegisterFunctionOnPropertyValueChanged(name: string, key: string): void;
  isStringInplacelyEditable(element: Base, stringName: string, item?: ItemValue): boolean;
  onStringEditorFocusedCallback: (locStr: LocalizableString) => void;
  maxVisibleChoices: number;
}
// The options as ITranslationCreatorOptions, or undefined for options without those members
// (EmptySurveyCreatorOptions in tests).
export function getTranslationCreatorOptions(options: ISurveyCreatorOptions): ITranslationCreatorOptions {
  const res = <ITranslationCreatorOptions>options;
  return !!res && typeof res.isStringInplacelyEditable === "function" &&
    typeof res.registerFunctionOnPropertyValueChanged === "function" ? res : undefined;
}
