import { Action, ActionContainer, ComputedUpdater, toCssClasses, ImageItemValue, ItemValue, property, QuestionSelectBase } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { ItemValueWrapperViewModel } from "./item-value";
import { getAcceptedTypesByContentMode } from "../utils/utils";

import "./image-item-value.scss";
import { getLocString } from "./../editorLocalization";
export class ImageItemValueWrapperViewModel extends ItemValueWrapperViewModel {
  private isChoosingNewFile = false;
  @property({ defaultValue: false }) isFileDragging: boolean;
  @property({ defaultValue: false }) isUploading;

  constructor(creator: SurveyCreatorModel, public question: QuestionSelectBase, public item: ImageItemValue, public templateData: any, public itemsRoot: HTMLElement) {
    super(creator, question, item);
  }

  getRootCss() {
    return toCssClasses(
      "svc-image-item-value-wrapper",
      "svc-image-item-value",
      (this.isNew || this.isUploading) && "svc-image-item-value--new",
      this.isDragDropGhost && "svc-image-item-value-wrapper--ghost",
      this.isFileDragging && "svc-image-item-value--file-dragging",
      this.getIsNewItemSingle() && "svc-image-item-value--single"
    );
  }

  public getIsNewItemSingle() {
    return this.isNew && this.question.choices.length === 0;
  }
  public get canRenderControls() {
    return this.getIsNewItemSingle() || !this.question.renderedImageWidth || this.question.renderedImageWidth > 150;
  }

  public get selectFileTitle() {
    return this.creator.getLocString("ed.selectFile");
  }

  public get removeFileTitle() {
    return this.creator.getLocString("ed.removeFile");
  }

  public get addFileTitle() {
    return this.creator.getLocString("ed.selectFile");
  }

  public get placeholderText(): string {
    if (this.creator.isMobileView)
      return getLocString("ed.imagePlaceHolderMobile");
    return getLocString("ed.imagePlaceHolder");
  }

  public get chooseImageText(): string {
    return getLocString("ed.imageChooseImage");
  }
  public get showChooseButtonAsIcon(): boolean {
    return !this.getIsNewItemSingle();
  }
  public get showPlaceholder(): boolean {
    return this.getIsNewItemSingle();
  }
  protected createActionsContainer(): ActionContainer {
    const container = new ActionContainer();
    container.elementIdOwner = this.creator.getElementIdOwner();
    container.setItems(this.createActions());
    return container;
  }
  protected createActions(): Array<Action> {
    return [
      new Action({
        id: "add",
        title: new ComputedUpdater(() => this.showChooseButtonAsIcon ? this.addFileTitle : this.chooseImageText) as unknown as string,
        iconName: new ComputedUpdater(() => this.showChooseButtonAsIcon ? "icon-add-lg" : undefined) as unknown as string,
        innerCss: "svc-image-item-value-controls__add",
        showTitle: new ComputedUpdater(() => !this.showChooseButtonAsIcon) as unknown as boolean,
        appearance: { style: "brand", mode: "secondary", size: "small" },
        onFocus: (_, event: FocusEvent) => {
          this.onFocusAction(event);
        },
        action: () => {
          this.chooseNewFile(this);
        }
      }),
    ];
  }
  private actionsContainerValue?: ActionContainer;
  public get actionsContainer() {
    if (!this.actionsContainerValue) {
      this.actionsContainerValue = this.createActionsContainer();
    }
    return this.actionsContainerValue;
  }

  protected createTopActions(): Array<Action> {
    return [
      new Action({
        id: "drag",
        component: "svc-image-item-drag-action",
        iconName: "icon-drag-24x24",
        showTitle: false,
        innerCss: "svc-image-item-value-controls__drag-area-indicator",
        data: { model: this },
        visible: new ComputedUpdater(() => this.isDraggable) as unknown as boolean,
        appearance: { style: "brand", mode: "quaternary-surface", size: "small" },
      }),
      new Action({
        id: "choose",
        title: new ComputedUpdater(() => this.selectFileTitle) as unknown as string,
        iconName: "icon-choosefile",
        showTitle: false,
        needSpace: true,
        visible: new ComputedUpdater(() => this.canEditChoices) as unknown as boolean,
        appearance: { style: "brand", mode: "quaternary-surface", size: "small" },
        onFocus: (_, event: FocusEvent) => {
          this.onFocusAction(event);
        },
        action: () => {
          this.chooseFile(this);
        }
      }),
      new Action({
        id: "remove",
        title: new ComputedUpdater(() => this.removeFileTitle) as unknown as string,
        iconName: "icon-delete",
        showTitle: false,
        visible: new ComputedUpdater(() => this.allowRemove) as unknown as boolean,
        appearance: { style: "alert", mode: "quaternary-surface", size: "small" },
        onFocus: (_, event: FocusEvent) => {
          this.onFocusAction(event);
        },
        action: () => {
          this.remove(this);
        }
      })
    ];
  }

  protected createTopActionsContainer(): ActionContainer {
    const container = new ActionContainer();
    container.elementIdOwner = this.creator.getElementIdOwner();
    container.containerCss = "svc-image-item-value-controls";
    container.setItems(this.createTopActions());
    container.flushUpdates();
    return container;
  }
  private topActionsContainerValue?: ActionContainer;
  public get topActionsContainer() {
    if (!this.topActionsContainerValue) {
      this.topActionsContainerValue = this.createTopActionsContainer();
    }
    return this.topActionsContainerValue;
  }

  // Choosing or uploading a file changes the question's choices.
  private get canEditChoices(): boolean {
    return !this.creator.readOnly && this.canTouchItems;
  }
  chooseFile(model: ImageItemValueWrapperViewModel) {
    if (!model.canEditChoices) return;
    const fileInput = <HTMLInputElement>model.itemsRoot.getElementsByClassName("svc-choose-file-input")[0];
    const context = { element: model.question, item: model.item, elementType: model.question.getType(), propertyName: "imageLink" };
    model.creator.chooseFiles(fileInput, (files: File[]) => {
      model.isUploading = true;
      model.creator.uploadFiles(files, model.question, (status, link) => {
        if (status === "success") {
          model.item.imageLink = link;
        }
        model.isUploading = false;
      }, context);
    }, context);
  }

  public uploadFiles(files) {
    if (!this.canEditChoices) {
      this.isChoosingNewFile = false;
      return;
    }
    this.isUploading = true;
    const context = { element: this.question, item: undefined, elementType: this.question.getType(), propertyName: "imageLink" };
    this.creator.uploadFiles(files, this.question, (status, link) => {
      if (status === "success") {
        this.creator.createNewItemValue(this.question, this.isChoosingNewFile, (res: ItemValue): void => {
          (<ImageItemValue>res).imageLink = link;
        });
      }
      this.isChoosingNewFile = false;
      this.isUploading = false;
    }, context);
  }

  chooseNewFile(model: ImageItemValueWrapperViewModel) {
    const fileInput = <HTMLInputElement>model.itemsRoot.getElementsByClassName("svc-choose-file-input")[0];
    model.creator.chooseFiles(fileInput, (files: File[]) => {
      this.isChoosingNewFile = true;
      model.uploadFiles(files);
    }, { element: model.question, item: model.item, elementType: model.question.getType(), propertyName: "imageLink" });
  }
  private onDragCounter: number = 0;
  onDragEnter = (event: any) => {
    if (this.isNew) {
      this.onDragCounter++;
      this.isFileDragging = true;
    }
  };
  onDragOver = (event: any) => {
    if (this.isNew) {
      event.dataTransfer.dropEffect = "copy";
      event.preventDefault();
    }
  };
  onDrop = (event: any) => {
    if (this.isNew) {
      this.onDragCounter = 0;
      this.isFileDragging = false;
      event.preventDefault();
      let input = event.dataTransfer;
      if (!input || !input.files || input.files.length < 1) return;
      let files = [];
      for (let i = 0; i < input.files.length; i++) {
        files.push(input.files[i]);
      }
      this.uploadFiles(files);
    }
  };
  onDragLeave = (event: any) => {
    if (this.isNew) {
      if (--this.onDragCounter == 0) {
        this.isFileDragging = false;
      }
    }
  };
  get acceptedTypes() {
    return getAcceptedTypesByContentMode(this.question.contentMode);
  }
  public dispose(): void {
    this.itemsRoot = undefined;
    super.dispose();
  }
}
