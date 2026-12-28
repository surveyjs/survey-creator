import { onTestFinished, vi } from "vitest";
import { QuestionAdornerViewModel } from "../src/components/question";
import { CreatorTester } from "./creator-tester";

// In-place editing of an Expression question's expression in its banner
export function createExpressionAdorner(json: any, name: string = "q1"): { creator: CreatorTester, question: any, adorner: QuestionAdornerViewModel } {
  const creator = new CreatorTester();
  creator.JSON = json;
  const question = creator.survey.getQuestionByName(name);
  const adorner = new QuestionAdornerViewModel(creator, question, <any>undefined);
  return { creator, question, adorner };
}
export function typeInExpressionEditor(adorner: QuestionAdornerViewModel, text: string): void {
  adorner.expressionBanner.editor.onInput({ target: { value: text, selectionStart: text.length } });
}
export function useFakeFocusTimers(): void {
  // selecting the question starts the focus timers of the creator and the grid: they must not run after the test
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });
}
