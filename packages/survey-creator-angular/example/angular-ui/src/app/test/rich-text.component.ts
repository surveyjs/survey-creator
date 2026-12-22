import { Component, ViewEncapsulation } from "@angular/core";
import { Serializer } from "survey-core";
import { TestDefaultComponent } from "./default.component";

@Component({
  selector: "test-rich-text",
  templateUrl: "./test.component.html",
  encapsulation: ViewEncapsulation.None
})
export class TestRichTextComponent extends TestDefaultComponent {
  protected override createCreator(): void {
    super.createCreator();
    // html and inlinehtml render as rich text on their own. There is no renderStringHandler to attach.
    Serializer.findProperty("survey", "description").type = "html";
    Serializer.findProperty("page", "description").type = "html";
    Serializer.findProperty("question", "title").type = "inlinehtml";
    Serializer.findProperty("itemvalue", "text").type = "inlinehtml";
  }
}
