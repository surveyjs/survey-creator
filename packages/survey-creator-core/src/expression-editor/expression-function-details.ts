import { Action, Base, ComputedUpdater, PopupModel, property } from "survey-core";
import { getLocString } from "../editorLocalization";
import { IExpressionFunctionDescription } from "./expression-editor-types";

// The parts of a function's description that its details show
export interface IExpressionFunctionDetailsView {
  signature?: string;
  description?: string;
  parameters: Array<{ name: string, text: string, description?: string }>;
  resultText?: string;
}

// The popups that show a function's details keep one width while the rows change (expression-editor.scss);
// the expanded details make them wider
export const detailsExpandedCss = "svc-expression-editor__popup--details-expanded";
export function updateDetailsExpandedCss(popup: PopupModel, expanded: boolean): void {
  const classes = (popup.cssClass || "").split(" ").filter(name => !!name && name !== detailsExpandedCss);
  if (expanded) classes.push(detailsExpandedCss);
  popup.cssClass = classes.join(" ");
}

// How a function's details show under the suggestions and in the function picker: the description alone, and the
// signature, the parameters and the result on demand. Without a description: the signature, with no button.
// One instance per editor: the suggestions and the pickers show the same parts.
export class ExpressionFunctionDetails extends Base {
  private toggleActionValue: Action;

  @property({ defaultValue: false }) expanded: boolean;

  public getType(): string {
    return "expressionfunctiondetails";
  }
  // the button shows when the description hides something
  public canToggle(description: IExpressionFunctionDescription): boolean {
    if (!description || !description.description) return false;
    return !!description.signature || description.parameters.length > 0 || !!description.resultText;
  }
  public getView(description: IExpressionFunctionDescription): IExpressionFunctionDetailsView {
    if (!description) return undefined;
    const res: IExpressionFunctionDetailsView = { parameters: [] };
    const showSignature = !description.description || this.expanded;
    if (showSignature && !!description.signature) res.signature = description.signature;
    if (!description.description) return res;
    res.description = description.description;
    if (!this.expanded) return res;
    res.parameters = description.parameters;
    if (!!description.resultText) res.resultText = description.resultText;
    return res;
  }
  public toggle(): void {
    this.expanded = !this.expanded;
  }
  public get toggleAction(): Action {
    if (!this.toggleActionValue) {
      this.toggleActionValue = new Action({
        id: "expression-function-details-toggle",
        innerCss: "svc-expression-editor__function-toggle",
        title: new ComputedUpdater<string>(() => getLocString(this.expanded ? "ed.expressionHideDetails" : "ed.expressionShowDetails")) as unknown as string,
        ariaExpanded: new ComputedUpdater<boolean>(() => this.expanded) as unknown as boolean,
        appearance: { style: "brand", mode: "tertiary", size: "xx-small" },
        action: () => this.toggle()
      });
    }
    return this.toggleActionValue;
  }
  public dispose(): void {
    if (!!this.toggleActionValue)this.toggleActionValue.dispose();
    this.toggleActionValue = undefined;
    super.dispose();
  }
}
