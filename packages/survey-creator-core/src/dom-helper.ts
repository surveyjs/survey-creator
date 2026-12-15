import { DomDocumentHelper } from "survey-core";

export class CreatorDomHelper {
  private static inputFileElement: HTMLInputElement;
  public static openFileDialog(callback: (file: File) => void, accept: string = ""): void {
    if (!DomDocumentHelper.isAvailable) return;
    if (!this.inputFileElement) {
      this.inputFileElement = DomDocumentHelper.createElement("input") as HTMLInputElement;
      this.inputFileElement.type = "file";
      this.inputFileElement.style.display = "none";
    }
    // The input is shared by every import action, so bind the handler on each call:
    // binding it once kept the first caller's callback for every later file.
    this.inputFileElement.onchange = () => {
      if (this.inputFileElement.files.length < 1) return;
      callback(this.inputFileElement.files[0]);
      this.inputFileElement.value = "";
    };
    this.inputFileElement.accept = accept;
    this.inputFileElement.click();
  }
}