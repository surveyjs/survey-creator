import { aiBundleData } from "./bundle.generated";
import { AIBundleLimits, AIContextType, AIMode, AIToolSchema } from "./types";

export const aiProtocolVersion = "1.0";

export function getAIBundleVersion(): string {
  return aiBundleData.bundleVersion;
}
// The manifest limits with the context's overrides (the survey context allows more steps and calls per step).
export function getAIBundleLimits(contextType?: AIContextType): AIBundleLimits {
  const base: AIBundleLimits = aiBundleData.limits;
  const ctx = !!contextType ? aiBundleData.contexts[contextType] : undefined;
  const own = !!ctx ? ctx.limits : undefined;
  if (!own) return base;
  return {
    maxSteps: own.maxSteps || base.maxSteps,
    maxLoadsPerStep: own.maxLoadsPerStep || base.maxLoadsPerStep,
    caps: Object.assign({}, base.caps, own.caps || {}),
  };
}

export function getToolSchemas(contextType: AIContextType, mode: AIMode): Array<AIToolSchema> {
  const ctx = aiBundleData.contexts[contextType];
  if (!ctx) return [];
  const names: Array<string> = ctx.tools;
  return (<Array<AIToolSchema>>aiBundleData.tools).filter(t => names.indexOf(t.name) > -1 && t.modes.indexOf(mode) > -1 &&
    t.contextTypes.indexOf(contextType) > -1);
}
export function getToolSchema(name: string): AIToolSchema {
  return (<Array<AIToolSchema>>aiBundleData.tools).filter(t => t.name === name)[0];
}

// A small validator for the JSON Schema subset the tool schemas use (type, enum, properties, required,
// additionalProperties: false, items, maxItems, maxLength, minimum, maximum). The server and the browser
// both run it, so the model's arguments are checked by the same rules on both sides.
export function validateBySchema(schema: any, value: any, path: string = "args"): Array<string> {
  const errors: Array<string> = [];
  if (!schema) return errors;
  const types: Array<string> = schema.type === undefined ? [] : Array.isArray(schema.type) ? schema.type : [schema.type];
  if (types.length > 0 && !types.some(t => matchesType(t, value))) {
    errors.push(path + ": expected " + types.join(" | "));
    return errors;
  }
  if (Array.isArray(schema.enum) && schema.enum.indexOf(value) < 0) {
    errors.push(path + ": must be one of " + schema.enum.join(", "));
  }
  if (typeof value === "string" && typeof schema.maxLength === "number" && value.length > schema.maxLength) {
    errors.push(path + ": longer than " + schema.maxLength);
  }
  if (typeof value === "number") {
    if (typeof schema.minimum === "number" && value < schema.minimum) errors.push(path + ": less than " + schema.minimum);
    if (typeof schema.maximum === "number" && value > schema.maximum) errors.push(path + ": greater than " + schema.maximum);
  }
  if (Array.isArray(value)) {
    if (typeof schema.maxItems === "number" && value.length > schema.maxItems) errors.push(path + ": more than " + schema.maxItems + " items");
    if (!!schema.items) value.forEach((item, i) => errors.push(...validateBySchema(schema.items, item, path + "[" + i + "]")));
  }
  if (isPlainObject(value) && (!!schema.properties || schema.additionalProperties === false)) {
    const props = schema.properties || {};
    (schema.required || []).forEach((name: string) => {
      if (value[name] === undefined) errors.push(path + "." + name + ": required");
    });
    Object.keys(value).forEach(name => {
      if (!props[name]) {
        if (schema.additionalProperties === false) errors.push(path + "." + name + ": not allowed");
        return;
      }
      // a model may send null for an optional field it does not use
      if (value[name] === null && (schema.required || []).indexOf(name) < 0) return;
      errors.push(...validateBySchema(props[name], value[name], path + "." + name));
    });
  }
  return errors;
}
function isPlainObject(value: any): boolean {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function matchesType(type: string, value: any): boolean {
  switch(type) {
    case "string": return typeof value === "string";
    case "number": return typeof value === "number" && isFinite(value);
    case "integer": return typeof value === "number" && Math.floor(value) === value;
    case "boolean": return typeof value === "boolean";
    case "array": return Array.isArray(value);
    case "object": return isPlainObject(value);
    case "null": return value === null;
    default: return true;
  }
}
