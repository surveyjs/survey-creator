import { ConditionsParser, Operand, BinaryOperand, UnaryOperand, FunctionOperand, Variable, Const, ArrayOperand, Helpers } from "survey-core";
export class SurveyLogicExpressionUpdater {
  private operand: Operand;
  private constChanges: Array<{op: Operand, val: any}> = [];
  constructor(expresion: string) {
    this.operand = new ConditionsParser().parseExpression(expresion);
  }
  public update(varName: string, oldValue: any, newValue: any): void {
    // an expression that does not parse (null operand) is left as is
    if (!this.operand) return;
    this.updateOperand(this.operand, varName.toLocaleLowerCase(), oldValue, newValue);
  }
  public get isModified(): boolean { return this.constChanges.length > 0; }
  public toString(): string {
    // the output is an expression that is parsed again: "=" for equal, the changed constants, no root brackets
    return this.operand.toString({
      constToString: (op: Const): string => this.constToString(op),
      operatorToString: (operatorName: string): string => SurveyLogicExpressionUpdater.operatorText[operatorName],
      skipRootBrackets: true
    });
  }
  private constToString(op: Const): string {
    for (var i = 0; i < this.constChanges.length; i ++) {
      if (this.constChanges[i].op === op) return this.constChanges[i].val;
    }
    return undefined;
  }
  static operatorText = {
    less: "<",
    lessorequal: "<=",
    greater: ">",
    greaterorequal: ">=",
    equal: "=",
    notequal: "!=",
    plus: "+",
    minus: "-",
    mul: "*",
    div: "/",
    power: "^",
    mod: "%",
    negate: "!",
  };
  private updateOperand(op: Operand, varName: string, oldValue: any, newValue: any): void {
    if (!op) return;
    const type = op.getType();
    if (type === "binary") {
      const bOP = <BinaryOperand>op;
      if (!bOP.isConjunction) {
        if (this.hasVarName(bOP.leftOperand, varName)) {
          this.updateOperandConst(bOP.rightOperand, oldValue, newValue);
          return;
        }
        if (this.hasVarName(bOP.rightOperand, varName)) {
          this.updateOperandConst(bOP.leftOperand, oldValue, newValue);
          return;
        }
      }
      // a conjunction, or a comparison of other operands: a comparison with the variable may be inside, e.g. {q2} = iif({q1} = 1, ...)
      this.updateOperand(bOP.leftOperand, varName, oldValue, newValue);
      this.updateOperand(bOP.rightOperand, varName, oldValue, newValue);
    } else if (type === "unary") {
      this.updateOperand((<UnaryOperand>op).expression, varName, oldValue, newValue);
    } else if (type === "function") {
      (<FunctionOperand>op).paramValues.forEach(param => this.updateOperand(param, varName, oldValue, newValue));
    }
  }
  private hasVarName(op: Operand, varName: string): boolean {
    if (!op || op.getType() !== "variable") return;
    return (<Variable>op).variable.toLowerCase() === varName;
  }
  private updateOperandConst(op: Operand, oldValue: any, newValue: any): void {
    if (op.getType() === "array") {
      const aOp = <ArrayOperand>op;
      if (Array.isArray(aOp.values)) {
        aOp.values.forEach(item => this.updateOperandConst(item, oldValue, newValue));
      }
    }
    if (op.getType() !== "const") return;
    const cOp = <Const>op;
    if (Helpers.isTwoValueEquals(cOp.correctValue, oldValue)) {
      newValue = this.getCorrectNewValue(cOp, newValue);
      this.constChanges.push({ op: op, val: newValue });
    }
  }
  private getCorrectNewValue(op: Const, newValue: any): any {
    // a quoted constant stays quoted; a text is quoted unless it is written as a number, e.g. "very good" or "01" are quoted, "3" is not
    if (op.isQuotedTextLiteral() || typeof newValue === "string" && !this.isNumberText(newValue)) {
      // a quoted Const renders its text with the quotes inside escaped
      return new Const("'" + newValue + "'").toString();
    }
    return newValue;
  }
  private isNumberText(val: string): boolean {
    return Helpers.isNumber(val) && String(Helpers.getNumber(val)) === val;
  }
}
export function updateLogicExpression(expression: string, varName: string, oldValue: any, newValue: any): string {
  const updater = new SurveyLogicExpressionUpdater(expression);
  updater.update(varName, oldValue, newValue);
  return updater.isModified ? updater.toString() : expression;
}