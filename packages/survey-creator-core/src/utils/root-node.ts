// Not exported from the entry file. On a server (Node without a DOM) the Document and ShadowRoot classes do not exist,
// and a bare "instanceof Document" throws.
export function isDocumentOrShadowRoot(root: any): root is Document | ShadowRoot {
  return typeof Document !== "undefined" && root instanceof Document ||
    typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot;
}
