
import { QuestionImageModel, SurveyElement, SurveyTemplateRendererTemplateData, SurveyModel, property, QuestionFileModel, Base, Serializer, toCssClasses, classesToSelector, ActionContainer, Action, ComputedUpdater } from "survey-core";
import { SurveyCreatorModel } from "../creator-base";
import { QuestionAdornerViewModel } from "./question";
import { getAcceptedTypesByContentMode } from "../utils/utils";
import { getLocString } from "../editorLocalization";

import "./question-image.scss";

export class QuestionImageAdornerViewModel extends QuestionAdornerViewModel {
  private editorSurveyModel: SurveyModel;
  public filePresentationModel: QuestionFileModel;

  private initFilePresentationModel(): void {
    this.filePresentationModel = Serializer.createClass("file", { name: this.question.name });
    this.editorSurveyModel = new SurveyModel();
    this.filePresentationModel.setSurveyImpl(this.editorSurveyModel);
    this.filePresentationModel.forceIsInputReadOnly = !this.creator.isCanModifyProperty(this.question, "imageLink");
    this.filePresentationModel.filePlaceholder = this.placeholderText;
    this.filePresentationModel.chooseButtonCaption = this.chooseImageText;
    this.filePresentationModel.acceptedTypes = "image/*";
    this.filePresentationModel.storeDataAsText = false;
    this.filePresentationModel.cssClasses.chooseFileIconId = "icon-choosefile";
    this.editorSurveyModel.onOpenFileChooser.add((s, o: any) => {
      this.creator.chooseFiles(o.input, o.callback, o.context);
    });
    this.editorSurveyModel.onUploadFiles.add((s, o) => {
      const fileToUpload = o.files[0];
      if (!!fileToUpload) {
        this.isUploading = true;
        this.creator.uploadFiles(o.files, this.question, (status, link) => {
          this.question.imageLink = link;
          o.callback(status, [{ content: link, file: o.files[0] }]);
          this.isUploading = false;
        }, { element: this.question, elementType: this.question.getType(), propertyName: "imageLink" });
      }
    });
    this.editorSurveyModel.onClearFiles.add((s, o) => {
      this.creator.clearFiles(o.value, this.question, (status, link) => {
        this.question.imageLink = link;
        o.callback(status, o.value);
      }, { element: this.question, elementType: this.question.getType(), propertyName: "imageLink" });
    });
  }

  constructor(
    creator: SurveyCreatorModel,
    surveyElement: SurveyElement,
    templateData: SurveyTemplateRendererTemplateData,
  ) {
    super(creator, surveyElement, templateData);
    this.initFilePresentationModel();
  }

  protected updateElementAllowOptions(options: any, operationsAllow: boolean): void {
    super.updateElementAllowOptions(options, operationsAllow);
    // The first call comes from the base constructor, before the model exists.
    if (this.filePresentationModel) {
      this.filePresentationModel.forceIsInputReadOnly = !this.creator.isCanModifyProperty(this.question, "imageLink");
    }
  }

  protected detachElement(surveyElement: SurveyElement): void {
    if (surveyElement) {
      surveyElement.unRegisterFunctionOnPropertyValueChanged("imageLink", "imageLinkValueChanged");
      (surveyElement as QuestionImageModel).locImageLink.onStringChanged.remove(this.imageLinkValueChangedHandler);
    }
    super.detachElement(this.element);
  }
  protected attachElement(surveyElement: SurveyElement): void {
    super.attachElement(surveyElement);
    if (surveyElement) {
      if (!this.imageLinkValueChangedHandler) {
        this.imageLinkValueChangedHandler = () => {
          this.updateIsEmptyElement();
          this.filePresentationModel.value = null;
          this.filePresentationModel.visible = this.isEmptyElement;
        };
      }
      surveyElement.registerFunctionOnPropertyValueChanged("imageLink", this.imageLinkValueChangedHandler, "imageLinkValueChanged");
      (surveyElement as QuestionImageModel).locImageLink.onStringChanged.add(this.imageLinkValueChangedHandler);
    }
  }

  @property({ defaultValue: false }) isUploading;
  chooseFile(model: QuestionImageAdornerViewModel) {
    const fileInput = <HTMLInputElement>model.rootElement.getElementsByClassName("svc-choose-file-input")[0];
    this.editorSurveyModel.chooseFiles(fileInput, (files: File[]) => {
      model.filePresentationModel.loadFiles(files);
    });
  }
  public get acceptedTypes(): string {
    return getAcceptedTypesByContentMode((this.surveyElement as QuestionImageModel).contentMode);
  }
  imageLinkValueChangedHandler: () => void;

  protected getIsEmptyElement() {
    return !this.question || !this.question.imageLink;
  }

  public get question(): QuestionImageModel {
    return this.surveyElement as QuestionImageModel;
  }

  public get placeholderText(): string {
    if (this.creator.isMobileView)
      return getLocString("ed.imagePlaceHolderMobile");
    return getLocString("ed.imagePlaceHolder");
  }

  public get chooseImageText(): string {
    return getLocString("ed.imageChooseImage");
  }

  protected getAnimatedElement() {
    if (this.isEmptyElement) {
      const cssClasses = this.filePresentationModel.cssClasses;
      if (cssClasses.root) {
        return this.surveyElement.getWrapperElement().querySelector(`:scope ${classesToSelector(cssClasses.root)}`) as HTMLElement;
      }
    }
    return super.getAnimatedElement();

  }
  protected createImageActionsContainer(): ActionContainer {
    const container = new ActionContainer();
    container.elementIdOwner = this.creator.getElementIdOwner();
    container.containerCss = "svc-image-question-controls";
    container.setItems(this.createImageActions());
    return container;
  }
  protected createImageActions(): Array<Action> {
    return [new Action({
      id: "choose",
      iconName: "icon-choosefile",
      showTitle: false,
      needSpace: true,
      visible: new ComputedUpdater(() => this.allowEdit) as unknown as boolean,
      appearance: { style: "brand", mode: "quaternary-surface", size: "small" },
      onFocus: (_, event: FocusEvent) => {
        this.select(this, event);
      },
      action: () => {
        this.chooseFile(this);
      }
    })
    ];
  }
  private imageActionsContainerValue?: ActionContainer;
  public get imageActionsContainer() {
    if (!this.imageActionsContainerValue) {
      this.imageActionsContainerValue = this.createImageActionsContainer();
    }
    return this.imageActionsContainerValue;
  }
  public css() {
    return toCssClasses(super.css(), this.isUploading && "svc-question__content--loading");
  }
}
