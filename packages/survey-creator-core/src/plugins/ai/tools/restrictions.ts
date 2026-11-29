import { Base, Serializer } from "survey-core";
import { SurveyCreatorModel } from "../../../creator-base";
import { fireAIPluginEvent, hasAIPluginEvent } from "../ai-plugin-host";
import { IExpressionSite } from "../../../expression-assistant/expression-check";
import { AIExpressionContext, AIOperation, AIRestrictions } from "../protocol/types";
import { toAddress } from "./addressing";

// Whether the property is shown for the object in the property grid (onPropertyShowing included).
export function isPropertyShownForAI(creator: SurveyCreatorModel, obj: Base, propertyName: string): boolean {
  const prop = Serializer.findProperty(obj.getType(), propertyName);
  if (!prop) return false;
  if (!prop.isVisible("", obj)) return false;
  try {
    return creator.onCanShowPropertyCallback(obj, prop, null, null, null) !== false;
  } catch{
    return true;
  }
}

export function isPropertyWritableForAI(creator: SurveyCreatorModel, obj: Base, propertyName: string): boolean {
  if (creator.readOnly) return false;
  return creator.isCanModifyProperty(obj, propertyName) !== false;
}

// PROTOCOL sec. 6.2: derived at request start; the plugin's onRequestRestrictions handler may only narrow.
export function deriveRestrictions(creator: SurveyCreatorModel, site: IExpressionSite, context?: AIExpressionContext): AIRestrictions {
  const readOnly = !isPropertyWritableForAI(creator, site.obj, site.propertyName) || !isPropertyShownForAI(creator, site.obj, site.propertyName);
  const base: AIRestrictions = {
    mode: "propose",
    scope: { kind: "property", address: toAddress(site.obj), property: site.propertyName },
    writableProperties: readOnly ? [] : [site.propertyName],
    allowedOperations: readOnly ? ["select"] : ["setProperty", "select"],
    readOnly: readOnly,
  };
  if (!hasAIPluginEvent(creator, "onRequestRestrictions")) return base;
  const proposed: AIRestrictions = JSON.parse(JSON.stringify(base));
  fireAIPluginEvent(creator, "onRequestRestrictions", { restrictions: proposed, context: context, element: site.obj, propertyName: site.propertyName });
  return narrowRestrictions(base, proposed);
}

export function narrowRestrictions(base: AIRestrictions, proposed: AIRestrictions): AIRestrictions {
  const res: AIRestrictions = JSON.parse(JSON.stringify(base));
  if (!proposed) return res;
  if (Array.isArray(proposed.writableProperties)) {
    // "*" (the survey assistant: every shown, writable property) narrows to the handler's list
    res.writableProperties = base.writableProperties.indexOf("*") > -1 ? proposed.writableProperties.filter(p => typeof p === "string") :
      base.writableProperties.filter(p => proposed.writableProperties.indexOf(p) > -1);
  }
  if (Array.isArray(proposed.allowedOperations)) {
    res.allowedOperations = base.allowedOperations.filter(op => proposed.allowedOperations.indexOf(op) > -1);
  }
  res.readOnly = base.readOnly || proposed.readOnly === true;
  if (res.readOnly) {
    res.writableProperties = [];
    res.allowedOperations = res.allowedOperations.filter(op => op === "select");
  }
  if (typeof proposed.note === "string" && !!proposed.note) res.note = proposed.note.substring(0, 200);
  return res;
}

// PROTOCOL sec. 6.3: re-derived against the resolved object at execution time. The reason is English and
// names only the rule kind, never the application's configuration.
export function checkWrite(creator: SurveyCreatorModel, restrictions: AIRestrictions, site: IExpressionSite,
  obj: Base, propertyName: string, operation: AIOperation = "setProperty"): true | { reason: string } {
  if (restrictions.allowedOperations.indexOf(operation) < 0 || restrictions.readOnly) return { reason: "not allowed by the application" };
  if (restrictions.scope.kind === "property") {
    if (obj !== site.obj || (propertyName || "").toLowerCase() !== site.propertyName.toLowerCase()) return { reason: "outside the requested property" };
  }
  if (restrictions.writableProperties.map(p => p.toLowerCase()).indexOf((propertyName || "").toLowerCase()) < 0) {
    return { reason: "outside the requested property" };
  }
  if (!isPropertyShownForAI(creator, obj, propertyName) || !isPropertyWritableForAI(creator, obj, propertyName)) {
    return { reason: "read-only property" };
  }
  return true;
}
