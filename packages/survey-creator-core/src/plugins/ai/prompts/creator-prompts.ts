import { expressionGuideSections, expressionGuideVersion } from "survey-core";
import { renderExpressionSyntax, surveyCorePrompts } from "survey-core/ai/prompts";
import type { AILoadable, AIPromptBundle, AIToolSchema } from "survey-core/ai/prompts";
import sharedSafety from "./shared/safety.md?raw";
import expressionRoot from "./contexts/expression/root.md?raw";
import expressionClarify from "./contexts/expression/clarify.md?raw";
import expressionExplain from "./contexts/expression/explain.md?raw";
import expressionFunctions from "./contexts/expression/functions.md?raw";
import expressionRefusal from "./contexts/expression/refusal.md?raw";
import expressionScopes from "./contexts/expression/scopes.md?raw";
import surveyRoot from "./contexts/survey/root.md?raw";
import surveySkillAdd from "./contexts/survey/skills/add.md?raw";
import surveySkillChange from "./contexts/survey/skills/change.md?raw";
import surveySkillMoveRemove from "./contexts/survey/skills/move-remove.md?raw";
import surveySkillLogic from "./contexts/survey/skills/logic.md?raw";
import surveySkillTranslate from "./contexts/survey/skills/translate.md?raw";
import surveyQuestionTypes from "./contexts/survey/question-types.md?raw";
import surveyRefusal from "./contexts/survey/refusal.md?raw";
import propertyRoot from "./contexts/property/root.md?raw";
import propertyColumns from "./contexts/property/columns.md?raw";
import propertyItemValues from "./contexts/property/itemvalues.md?raw";
import propertyLogicItem from "./contexts/property/logicItem.md?raw";
import propertyMask from "./contexts/property/mask.md?raw";
import propertyRefusal from "./contexts/property/refusal.md?raw";
import propertyText from "./contexts/property/text.md?raw";
import propertyValidators from "./contexts/property/validators.md?raw";
import propertyValue from "./contexts/property/value.md?raw";
import elementRoot from "./contexts/element/root.md?raw";
import skillMasks from "./skills/masks.md?raw";
import skillOtherChoice from "./skills/other-choice.md?raw";
import skillSliderBinding from "./skills/slider-binding.md?raw";
import addElementsTool from "./tools/1.0/add_elements.json?raw";
import getElementTool from "./tools/1.0/get_element.json?raw";
import getExpressionContextTool from "./tools/1.0/get_expression_context.json?raw";
import getOutlineTool from "./tools/1.0/get_outline.json?raw";
import getPropertySchemaTool from "./tools/1.0/get_property_schema.json?raw";
import listQuestionsTool from "./tools/1.0/list_questions.json?raw";
import loadInstructionsTool from "./tools/1.0/load_instructions.json?raw";
import moveElementTool from "./tools/1.0/move_element.json?raw";
import proposeValueTool from "./tools/1.0/propose_value.json?raw";
import removeElementsTool from "./tools/1.0/remove_elements.json?raw";
import searchElementsTool from "./tools/1.0/search_elements.json?raw";
import selectElementTool from "./tools/1.0/select_element.json?raw";
import setPropertyTool from "./tools/1.0/set_property.json?raw";
import updateElementsTool from "./tools/1.0/update_elements.json?raw";

// git may check a text out with CRLF line ends: the prompt is the same on every platform
const lf = (text: string): string => text.replace(/\r\n/g, "\n");
const toolOf = (text: string): AIToolSchema => JSON.parse(text);
// ask_user and reply are survey-core's: every AI feature of SurveyJS asks and answers the same way
const coreTool = (name: string): AIToolSchema => surveyCorePrompts.tools["1.0"].filter(t => t.name === name)[0];

// The survey and element assistants: the first prompt offers the reads, ask_user, reply and load_instructions; a skill
// brings its instructions and the write tools it needs (a small model reads a few tools at a time)
const surveyReadTools = ["get_outline", "get_element", "search_elements", "ask_user", "reply", "load_instructions"];
const surveySkills: { [name: string]: AILoadable } = {
  "add": { file: "contexts/survey/skills/add.md", tools: ["add_elements", "get_property_schema", "select_element"] },
  "change": { file: "contexts/survey/skills/change.md", tools: ["update_elements", "get_property_schema", "select_element"] },
  "move-remove": { file: "contexts/survey/skills/move-remove.md", tools: ["move_element", "remove_elements", "select_element"] },
  "logic": { file: "contexts/survey/skills/logic.md", tools: ["update_elements", "get_expression_context"] },
  "translate": { file: "contexts/survey/skills/translate.md", tools: ["update_elements"] },
};

// The prompts of Survey Creator's AI assistant - the contexts "expression", "survey", "property" and "element" - for
// survey-ai-server's createAIHandler({ prompts }) and for CreatorAIPlugin({ prompts }), next to survey-core's:
// prompts: [surveyCorePrompts, creatorPrompts]. The expression syntax is rendered from the parser-tested guide of this
// survey-core. The tools are in the order of their file names, as the AI server's bundle had them.
export const creatorPrompts: AIPromptBundle = {
  name: "survey-creator",
  protocol: ["1.0"],
  files: {
    "shared/safety.md": lf(sharedSafety),
    "contexts/expression/root.md": lf(expressionRoot),
    "contexts/expression/clarify.md": lf(expressionClarify),
    "contexts/expression/explain.md": lf(expressionExplain),
    "contexts/expression/functions.md": lf(expressionFunctions),
    "contexts/expression/refusal.md": lf(expressionRefusal),
    "contexts/expression/scopes.md": lf(expressionScopes),
    "contexts/expression/expression-syntax.md": renderExpressionSyntax(expressionGuideSections, expressionGuideVersion),
    "contexts/survey/root.md": lf(surveyRoot),
    "contexts/survey/skills/add.md": lf(surveySkillAdd),
    "contexts/survey/skills/change.md": lf(surveySkillChange),
    "contexts/survey/skills/move-remove.md": lf(surveySkillMoveRemove),
    "contexts/survey/skills/logic.md": lf(surveySkillLogic),
    "contexts/survey/skills/translate.md": lf(surveySkillTranslate),
    "contexts/survey/question-types.md": lf(surveyQuestionTypes),
    "contexts/survey/refusal.md": lf(surveyRefusal),
    "contexts/property/root.md": lf(propertyRoot),
    "contexts/property/columns.md": lf(propertyColumns),
    "contexts/property/itemvalues.md": lf(propertyItemValues),
    "contexts/property/logicItem.md": lf(propertyLogicItem),
    "contexts/property/mask.md": lf(propertyMask),
    "contexts/property/refusal.md": lf(propertyRefusal),
    "contexts/property/text.md": lf(propertyText),
    "contexts/property/validators.md": lf(propertyValidators),
    "contexts/property/value.md": lf(propertyValue),
    "contexts/element/root.md": lf(elementRoot),
    "skills/masks.md": lf(skillMasks),
    "skills/other-choice.md": lf(skillOtherChoice),
    "skills/slider-binding.md": lf(skillSliderBinding),
  },
  tools: {
    "1.0": [
      toolOf(addElementsTool), coreTool("ask_user"), toolOf(getElementTool), toolOf(getExpressionContextTool), toolOf(getOutlineTool),
      toolOf(getPropertySchemaTool), toolOf(listQuestionsTool), toolOf(loadInstructionsTool), toolOf(moveElementTool), toolOf(proposeValueTool),
      toolOf(removeElementsTool), coreTool("reply"), toolOf(searchElementsTool), toolOf(selectElementTool), toolOf(setPropertyTool),
      toolOf(updateElementsTool),
    ],
  },
  contexts: {
    expression: {
      root: "contexts/expression/root.md",
      always: ["shared/safety.md"],
      loadable: {
        "expression-syntax": "contexts/expression/expression-syntax.md",
        "functions": "contexts/expression/functions.md",
        "scopes": "contexts/expression/scopes.md",
        "clarify": "contexts/expression/clarify.md",
        "explain": "contexts/expression/explain.md",
        "refusal": "contexts/expression/refusal.md",
      },
      tools: ["get_outline", "get_element", "search_elements", "list_questions", "get_property_schema", "get_expression_context", "set_property",
        "select_element", "ask_user", "reply", "load_instructions"],
    },
    survey: {
      root: "contexts/survey/root.md",
      always: ["shared/safety.md"],
      // the first prompt offers the reads; a skill brings the write tools it needs
      loadable: Object.assign({}, surveySkills, {
        "question-types": "contexts/survey/question-types.md",
        "expression-syntax": "contexts/expression/expression-syntax.md",
        "functions": "contexts/expression/functions.md",
        "scopes": "contexts/expression/scopes.md",
        "clarify": "contexts/expression/clarify.md",
        "refusal": "contexts/survey/refusal.md",
        "pattern:masks": "skills/masks.md",
        "pattern:other-choice": "skills/other-choice.md",
        "pattern:slider-binding": "skills/slider-binding.md",
      }),
      tools: surveyReadTools,
      limits: { maxSteps: 16, caps: { toolCallsPerStep: 12, setPropertyValue: 20000 } },
    },
    property: {
      root: "contexts/property/root.md",
      always: ["shared/safety.md"],
      variants: {
        key: "propertyKind",
        files: {
          itemvalues: "contexts/property/itemvalues.md",
          columns: "contexts/property/columns.md",
          validators: "contexts/property/validators.md",
          mask: "contexts/property/mask.md",
          text: "contexts/property/text.md",
          value: "contexts/property/value.md",
          logicItem: "contexts/property/logicItem.md",
        },
      },
      loadable: {
        "expression-syntax": "contexts/expression/expression-syntax.md",
        "functions": "contexts/expression/functions.md",
        "clarify": "contexts/expression/clarify.md",
        "refusal": "contexts/property/refusal.md",
        "pattern:masks": "skills/masks.md",
        "pattern:other-choice": "skills/other-choice.md",
        "pattern:slider-binding": "skills/slider-binding.md",
      },
      tools: ["get_outline", "get_element", "search_elements", "get_property_schema", "get_expression_context", "propose_value", "select_element",
        "ask_user", "reply", "load_instructions"],
      limits: { caps: { proposeValueBytes: 20000 } },
    },
    element: {
      root: "contexts/element/root.md",
      always: ["shared/safety.md"],
      loadable: Object.assign({}, surveySkills, {
        "question-types": "contexts/survey/question-types.md",
        "expression-syntax": "contexts/expression/expression-syntax.md",
        "functions": "contexts/expression/functions.md",
        "clarify": "contexts/expression/clarify.md",
        "refusal": "contexts/property/refusal.md",
        "pattern:masks": "skills/masks.md",
        "pattern:other-choice": "skills/other-choice.md",
        "pattern:slider-binding": "skills/slider-binding.md",
      }),
      tools: surveyReadTools,
      limits: { maxSteps: 14, caps: { toolCallsPerStep: 8, setPropertyValue: 20000 } },
    },
  },
  limits: {
    maxSteps: 8,
    maxLoadsPerStep: 3,
    caps: {
      userText: 2000, messages: 60, toolResultBytes: 16384, requestBytes: 262144, replyText: 3000, askQuestion: 300, askOptions: 6,
      askOptionLabel: 120, setPropertyValue: 4000, toolCallsPerStep: 4,
    },
  },
};
