import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { CreatorComponent } from "./creator.component";
import { SurveyModule } from "survey-angular-ui";
import { DesignerTabComponent } from "./tabs/designer/designer.component";
import { TabbedMenuItemComponent } from "./tabbed-menu/tabbed-menu/tabbed-menu-item.component";
import { TabbledMenuComponent } from "./tabbed-menu/tabbed-menu/tabbed-menu.component";
import { TabbedMenuItemWrapperComponent } from "./tabbed-menu/tabbed-menu/tabbed-menu-item-wrapper.component";
import { SidebarComponent } from "./side-bar/side-bar.component";
import { SidebarPageComponent } from "./side-bar/side-bar-page.component";
import { SidebarDefaultHeaderComponent } from "./side-bar/side-bar-default-header.component";

import { TabButtonComponent } from "./side-bar/tab-button.component";
import { TabsComponent } from "./side-bar/tabs.component";
import { TabControlComponent } from "./side-bar/tab-control.component";
import { SidebarPropertyGridHeaderComponent } from "./side-bar/side-bar-property-grid-header.component";
import { PropertyGridPlaceholderComponent } from "./side-bar/property-grid-placeholder.component";
import { SidebarHeaderComponent } from "./side-bar/side-bar-header.component";
import { ComponentContainerComponent } from "./components/component-container.component";
import { VariablesViewerComponent } from "./components/variables-viewer.component";
import { IconItemComponent } from "./components/icon-item.component";
import { SideBarLaunchCardComponent } from "./side-bar/side-bar-launch-card.component";

import { ObjectSelectorComponent } from "./side-bar/object-selector.component";
import { PropertyGridComponent } from "./side-bar/property-grid.component";
import { SearchComponent } from "./components/search.component";
import { TextareaJsonEditorComponent } from "./tabs/json/json-editor-textarea.component";
import { AceJsonEditorComponent } from "./tabs/json/json-editor-ace.component";
import { MonacoJsonEditorComponent } from "./tabs/json/json-editor-monaco.component";
import { LogicTabComponent } from "./tabs/logic/logic.component";
import { ActionButtonComponent } from "./components/action-button.component";
import { QuestionPgErrorComponent } from "./components/question-error.component";
import { SurfacePlaceholderComponent } from "./components/surface-placeholder.component";
import { SwitcherComponent } from "./components/switcher.component";
import { CollabRowComponent } from "./components/collab-row.component";
import { FloatingPanelComponent } from "./components/floating-panel.component";
import { LinkValueQuestionComponent } from "./questions/question-link-value.component";
import { EmbeddedSurveyQuestionComponent } from "./questions/question-embedded-survey.component";
import { TranslationTabComponent } from "./tabs/translation/translation.component";
import { TranslationSkeletonComponent } from "./tabs/translation/translation-line-skeleton.component";
import { SimulatorComponent } from "./tabs/preview/simulator.component";
import { SurveyResultsComponent } from "./tabs/preview/survey-results.component";
import { SurveyResultsTableRowComponent } from "./tabs/preview/survey-results-row.component";
import { TestTabComponent } from "./tabs/preview/test.component";
import { ThemeTabComponent } from "./tabs/theme/theme.component";
import { PageDesignerComponent } from "./page.component";
import { AddQuestionButtonComponent } from "./add-question.component";
import { QuestionDesignerComponent } from "./question.component";
import { ItemValueDesignerComponent } from "./adorners/item-value.component";
import { ImageItemValueDesignerComponent } from "./adorners/image-item-value.component";
import { QuestionDropdownDesignerComponent, QuestionDropdownAdornerDesignerComponent } from "./adorners/question-dropdown.component";
import { QuestionImageDesignerComponent, QuestionImageAdornerDesignerComponent } from "./adorners/question-image.component";
import { QuestionHtmlDesignerComponent, QuestionHtmlAdornerDesignerComponent } from "./adorners/question-html.component";
import { PanelDesignerComponent } from "./panel.component";
import { AdaptiveToolboxComponent } from "./toolbox/adaptive-toolbox.component";
import { ToolboxToolComponent } from "./toolbox/toolbox-tool.component";
import { ToolboxItemComponent } from "./toolbox/toolbox-item.component";
import { ToolboxItemGroupComponent } from "./toolbox/toolbox-item-group.component";
import { ToolboxListComponent } from "./toolbox/toolbox-list.component";
import { ToolboxCategoryComponent } from "./toolbox/toolbox-category.component";
import { StringEditorComponent } from "./string-editor.component";
import { PageNavigatorComponent } from "./page-navigator/page-navigator.component";
import { PageNavigatorItemComponent } from "./page-navigator/page-navigator-item.component";
import { LogicOperatorComponent } from "./questions/logic-operator.component";
import { MatrixCellComponent } from "./adorners/matrix-cell.component";
import { QuestionEditorComponent } from "./question-editor.component";
import { CellQuestionDropdownComponent } from "./adorners/cell-question-dropdown.component";
import { CreatorRowComponent } from "./row.component";
import { CellQuestionComponent } from "./adorners/cell-question.component";
import { QuestionWidgetDesignerComponent } from "./question-widget.component";
import { QuestionRatingAdornerDesignerComponent, QuestionRatingDesignerComponent } from "./adorners/question-rating.component";
import { TranslationDropdownQuestionComponent } from "./adorners/translation-dropdown-question.component";
import { TranslationHtmlQuestionComponent } from "./adorners/translation-html-question.component";
import { CreatorLogoImageComponent } from "./header/logo-image.component";
import { QuestionSpinEditorComponent } from "./custom-questions/spin-editor.component";
import { QuestionExpressionEditComponent } from "./custom-questions/expression-editor.component";
import { ExpressionEditorMirrorComponent } from "./custom-questions/expression-editor-mirror.component";
import { ExpressionEditorSuggestionComponent } from "./custom-questions/expression-editor-suggestion.component";
import { ExpressionEditorSuggestionsComponent } from "./custom-questions/expression-editor-suggestions.component";
import { ExpressionFunctionDescriptionComponent } from "./custom-questions/expression-function-description.component";
import { ExpressionEditorPickerComponent } from "./custom-questions/expression-editor-picker.component";
import { SpinEditorButtonComponent } from "./custom-questions/spin-editor-button.component";
import { ColorItemComponent } from "./custom-questions/color-item.component";
import { QuestionColorComponent } from "./custom-questions/color.component";
import { SwatchComponent } from "./custom-questions/swatch.component";
import { QuestionFileEditorComponent } from "./custom-questions/file.component";
import { FileEditorButtonComponent } from "./custom-questions/file-editor-button.component";
import { QuestionBannerComponent } from "./question-banner.component";
import { ExpressionBannerComponent } from "./expression-banner.component";
import { JsonErrorItemComponent } from "./tabs/json/json-error-item.component";
import { TranslateFromAction } from "./tabs/translation/translate-from-action.component";
import { TranslationLocaleItemComponent } from "./tabs/translation/translation-locale-item.component";
import { QuestionElementContentComponent } from "./question-element-content.component";
import { PageElementContentComponent } from "./page-element-content.component";
import { PageWrapperComponent } from "./page-wrapper.component";
import { ContainerTabComponent } from "./tabs/container/container-tab.component";
import { ImageItemDragActionComponent } from "./adorners/image-item-drag-action.component";

@NgModule({
  declarations: [CreatorComponent, DesignerTabComponent, PageDesignerComponent, QuestionDesignerComponent, PanelDesignerComponent, TabbledMenuComponent, TabbedMenuItemComponent, TabbedMenuItemWrapperComponent, SidebarComponent, SidebarPageComponent, SidebarDefaultHeaderComponent, ObjectSelectorComponent, SidebarPropertyGridHeaderComponent, PropertyGridPlaceholderComponent, SidebarHeaderComponent, TabControlComponent, TabsComponent, TabButtonComponent, PropertyGridComponent, SearchComponent, TextareaJsonEditorComponent, AceJsonEditorComponent, MonacoJsonEditorComponent, LogicTabComponent, ActionButtonComponent, QuestionPgErrorComponent, SurfacePlaceholderComponent, SwitcherComponent, CollabRowComponent, FloatingPanelComponent, LinkValueQuestionComponent, EmbeddedSurveyQuestionComponent, TranslationTabComponent, TranslationSkeletonComponent, SimulatorComponent, TestTabComponent, SurveyResultsComponent, SurveyResultsTableRowComponent, ThemeTabComponent,
    AdaptiveToolboxComponent, ToolboxToolComponent, ToolboxItemComponent, ToolboxItemGroupComponent, ToolboxListComponent, ToolboxCategoryComponent, StringEditorComponent, PageNavigatorComponent, PageNavigatorItemComponent,
    QuestionDropdownDesignerComponent, QuestionDropdownAdornerDesignerComponent, QuestionImageDesignerComponent, QuestionImageAdornerDesignerComponent, QuestionHtmlDesignerComponent, QuestionHtmlAdornerDesignerComponent, TranslationDropdownQuestionComponent, TranslationHtmlQuestionComponent,
    ItemValueDesignerComponent, ImageItemValueDesignerComponent, LogicOperatorComponent, MatrixCellComponent, QuestionEditorComponent, CellQuestionDropdownComponent, CreatorRowComponent, CellQuestionComponent, QuestionWidgetDesignerComponent, CreatorLogoImageComponent,
    QuestionRatingAdornerDesignerComponent, QuestionRatingDesignerComponent, QuestionSpinEditorComponent, SpinEditorButtonComponent, QuestionExpressionEditComponent, ExpressionEditorMirrorComponent, ExpressionEditorSuggestionComponent, ExpressionEditorSuggestionsComponent, ExpressionFunctionDescriptionComponent, ExpressionEditorPickerComponent, ColorItemComponent, QuestionColorComponent, SwatchComponent, QuestionFileEditorComponent, FileEditorButtonComponent, AddQuestionButtonComponent, QuestionBannerComponent, ExpressionBannerComponent, JsonErrorItemComponent,
    TranslateFromAction, TranslationLocaleItemComponent, QuestionElementContentComponent, PageElementContentComponent, PageWrapperComponent, ComponentContainerComponent, VariablesViewerComponent,
    IconItemComponent, SideBarLaunchCardComponent, ContainerTabComponent, ImageItemDragActionComponent],

  imports: [
    CommonModule, FormsModule, SurveyModule
  ],
  exports: [
    CreatorComponent, DesignerTabComponent, PageDesignerComponent, QuestionDesignerComponent, PanelDesignerComponent, TabbledMenuComponent, TabbedMenuItemComponent, TabbedMenuItemWrapperComponent, SidebarComponent, SidebarPageComponent, SidebarDefaultHeaderComponent, SidebarPropertyGridHeaderComponent, PropertyGridPlaceholderComponent, SidebarHeaderComponent, TabControlComponent, TabsComponent, TabButtonComponent, ObjectSelectorComponent, PropertyGridComponent, SearchComponent, TextareaJsonEditorComponent, AceJsonEditorComponent, MonacoJsonEditorComponent, LogicTabComponent, ActionButtonComponent, QuestionPgErrorComponent, SurfacePlaceholderComponent, SwitcherComponent, CollabRowComponent, FloatingPanelComponent, LinkValueQuestionComponent, EmbeddedSurveyQuestionComponent, TranslationTabComponent, TranslationSkeletonComponent, SimulatorComponent, TestTabComponent, SurveyResultsComponent, SurveyResultsTableRowComponent, ThemeTabComponent,
    AdaptiveToolboxComponent, ToolboxToolComponent, ToolboxItemComponent, ToolboxItemGroupComponent, ToolboxListComponent, ToolboxCategoryComponent, StringEditorComponent, PageNavigatorComponent, PageNavigatorItemComponent,
    QuestionDropdownDesignerComponent, QuestionDropdownAdornerDesignerComponent, QuestionImageDesignerComponent, QuestionImageAdornerDesignerComponent, QuestionHtmlDesignerComponent, QuestionHtmlAdornerDesignerComponent, TranslationDropdownQuestionComponent, TranslationHtmlQuestionComponent,
    ItemValueDesignerComponent, ImageItemValueDesignerComponent, LogicOperatorComponent, MatrixCellComponent, QuestionEditorComponent, CellQuestionDropdownComponent, CreatorRowComponent, CellQuestionComponent, QuestionWidgetDesignerComponent, CreatorLogoImageComponent,
    QuestionRatingAdornerDesignerComponent, QuestionRatingDesignerComponent, QuestionSpinEditorComponent, SpinEditorButtonComponent, QuestionExpressionEditComponent, ExpressionEditorMirrorComponent, ExpressionEditorSuggestionComponent, ExpressionEditorSuggestionsComponent, ExpressionFunctionDescriptionComponent, ExpressionEditorPickerComponent, ColorItemComponent, QuestionColorComponent, SwatchComponent, QuestionFileEditorComponent, FileEditorButtonComponent, AddQuestionButtonComponent, QuestionBannerComponent, ExpressionBannerComponent, JsonErrorItemComponent, TranslateFromAction, TranslationLocaleItemComponent, QuestionElementContentComponent, PageElementContentComponent, ComponentContainerComponent, VariablesViewerComponent,
    IconItemComponent, SideBarLaunchCardComponent, ContainerTabComponent, ImageItemDragActionComponent],
  providers: [],
})
export class SurveyCreatorModule { }
