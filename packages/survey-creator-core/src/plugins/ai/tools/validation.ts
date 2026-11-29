import { Base, ConditionsParser, Serializer } from "survey-core";
import { ISurveyLintOptions } from "survey-core/linter";
import { SurveyCreatorModel } from "../../../creator-base";
import { checkExpression, IExpressionCheckFinding, IExpressionCheckResult } from "../../../expression-assistant/expression-check";
import { AIValidationFinding, AIValidationResult } from "../protocol/types";

export interface IAIValidationOutput {
  result: AIValidationResult;
  // the shipped check's result (localized texts, one-click fixes) for the proposal card
  check?: IExpressionCheckResult;
}

export function parseExpressionError(value: string): { at: number, code: string } {
  const parser = new ConditionsParser();
  const operand = parser.parseExpression(value);
  if (!operand) {
    const err: any = parser.error;
    return { at: !!err ? err.at : 0, code: !!err ? err.code : "invalid" };
  }
  return undefined;
}

export function mapCheckFinding(f: IExpressionCheckFinding): AIValidationFinding {
  const res: AIValidationFinding = { severity: <any>f.severity, code: f.ruleId + ":" + f.reason, message: f.englishText || f.text };
  if (!!f.fix) res.fix = f.fix.expression;
  return res;
}

// PROTOCOL sec. 4.5: syntax -> serializer -> lint (the shipped linter diff at the site).
export function validateExpressionWrite(creator: SurveyCreatorModel, obj: Base, propertyName: string, value: string,
  lintOptions: ISurveyLintOptions): IAIValidationOutput {
  const res: AIValidationResult = { ok: false, stage: "syntax", findings: [], attempt: 0, attemptsLeft: 0 };
  if (typeof value !== "string") {
    res.findings.push({ severity: "error", code: "syntax:not-a-string", message: "The value must be a string." });
    return { result: res };
  }
  if (!!value.trim()) {
    const err = parseExpressionError(value);
    if (!!err) {
      res.findings.push({ severity: "error", code: "syntax:" + err.code, message: "The expression does not parse (at character " + err.at + ")." });
      return { result: res };
    }
  }
  res.stage = "serializer";
  const prop = Serializer.findProperty(obj.getType(), propertyName);
  if (!prop) {
    res.findings.push({ severity: "error", code: "serializer:unknown-property", message: "The element has no property " + propertyName + "." });
    return { result: res };
  }
  if (!prop.isVisible("", obj)) {
    res.findings.push({ severity: "error", code: "serializer:hidden-property", message: "The property is not available for this element." });
    return { result: res };
  }
  if (prop.type !== "condition" && prop.type !== "expression") {
    res.findings.push({ severity: "error", code: "serializer:not-an-expression", message: "The property is not an expression." });
    return { result: res };
  }
  res.stage = "lint";
  const check = checkExpression(creator, value, [{ obj: obj, propertyName: propertyName }], undefined, lintOptions);
  res.findings = check.findings.map(mapCheckFinding);
  res.ok = check.isComplete && check.errorCount === 0;
  if (!check.isComplete) {
    res.findings.push({ severity: "error", code: "lint:incomplete", message: "The expression could not be checked at its target." });
  }
  return { result: res, check: check };
}
