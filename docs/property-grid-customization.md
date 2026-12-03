---
title: Property Grid Customization | JavaScript Survey Creator
description: Learn how to hide survey properties from Property Grid, add custom properties to it, and override default property values. Read this guide for SurveyJS Survey Creator.
---

# Property Grid Customization

Property Grid displays the properties of a selected survey element and allows a user to change the property values. This help topic describes how you can modify the Property Grid contents.

<img src="images/survey-creator-property-grid.png" alt="Survey Creator - Property Grid" width="1544" height="684">

## Hide Properties from the Property Grid

If you want to prevent users from accessing or modifying a certain survey element's property, you can hide it from the Property Grid by handling the Survey Creator's [`onPropertyShowing`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onPropertyShowing) event. Its second parameter includes the `show` Boolean property. Disable it for the properties you want to hide.

The following example illustrates two cases: hide black-listed properties and keep only white-listed properties. This code hides the properties for [Panel](https://surveyjs.io/Documentation/Library?id=panelmodel) questions.

```js
const blackList = [ "visible", "isRequired" ];
// const whiteList = [ "title", "name" ];

creator.onPropertyShowing.add((_, options) => {
  if (options.element.getType() === "panel") {
    // Hide properties found in `blackList`
    options.show = blackList.indexOf(options.property.name) === -1;

    // Hide all properties except those found in `whiteList`
    // options.show = whiteList.indexOf(options.property.name) > -1;
  }
});
```

[View Demo](https://surveyjs.io/survey-creator/examples/removeproperties/ (linkStyle))

Hiding a property from the Property Grid does not prevent users from editing it on the design surface. To disable in-place editing for a specific property, handle [`onAllowInplaceEdit`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#onAllowInplaceEdit) and set `options.allow` to `false`. For example, use the following code to disable editing the survey description on the design surface:

```js
creator.onAllowInplaceEdit.add((_, options) => {
  if (options.element.getType() === "survey" && options.propertyName === "description") {
    options.allow = false;
  }
});
```

## Override Default Property Values

To provide defaults for the survey being edited, specify the `surveyOptions.propertyDefaults` object when you instantiate Survey Creator. Use registered SurveyJS class names as keys. If a property is omitted from the survey JSON, SurveyJS first looks for a default on the element's class, then on its parent classes.

The following example makes every row in a Single-Select Matrix question required by default:

```js
import { SurveyCreatorModel } from "survey-creator-core";

const surveyOptions = {
  propertyDefaults: {
    matrix: { eachRowRequired: true }
  }
};

const creator = new SurveyCreatorModel({ surveyOptions });
creator.JSON = surveyJson;
```

If you want to override the default value of a localizable property, do it using [localization capabilities](/form-library/documentation/survey-localization#override-individual-translations). In most cases, localizable properties are those that specify UI captions: [`completeText`](/form-library/documentation/api-reference/survey-data-model#completeText), [`pageNextText`](/form-library/documentation/api-reference/survey-data-model#pageNextText), [`pagePrevText`](/form-library/documentation/api-reference/survey-data-model#pagePrevText), etc.

```js
// Get English locale translations
const engLocale = Survey.getLocaleStrings("en");
// In modular applications
import { getLocaleStrings } from "survey-core";
const engLocale = getLocaleStrings("en");

engLocale.pagePrevText = "Back";
engLocale.pageNextText = "Forward";
engLocale.completeText = "Send";
```

> Property defaults and localization overrides are not stored in the survey JSON schema. To ensure they are applied when the survey runs, pass the same options to the `SurveyModel` constructor&mdash;`new SurveyModel(surveyJson, surveyOptions)`&mdash;and apply the localization overrides in the rendering application. Alternatively, you can use Survey Creator events to save explicit property values in the survey JSON. For more information, refer to the following help topic:
>
> [Customize Survey Elements on Creation](/survey-creator/documentation/customize-survey-creation-process#customize-survey-elements-on-creation (linkStyle))

## Add Help Texts to Property Editors

Property editors can display hints or tooltips that help survey authors specify correct property values. For example, the following image illustrates a hint for the [`acceptedTypes`](https://surveyjs.io/form-library/documentation/api-reference/file-model#acceptedTypes) property editor in a [File Upload](https://surveyjs.io/form-library/examples/file-upload/) question: 

<img src="images/property-grid-hint.png" alt="Survey Creator: Hints in the Property Grid" width="1544" height="600">

Hints are stored in the `pehelp` object (stands for "property editor help") within [localization dictionaries](https://github.com/surveyjs/survey-creator/tree/90de47d2c9da49b06a7f97414026d70f7acf05c6/packages/survey-creator-core/src/localization). You can use [localization API](https://surveyjs.io/survey-creator/documentation/survey-localization-translate-surveys-to-different-languages#override-individual-translations) to specify or override help texts within this object. For instance, the code below specifies a hint for the [`title`](https://surveyjs.io/form-library/documentation/api-reference/question#title) property editor.

```js
// Get English translations
const translations = SurveyCreatorCore.getLocaleStrings("en");
// In modular applications
import { getLocaleStrings } from "survey-creator-core";
const translations = getLocaleStrings("en");

translations.pehelp.title = "A hint for the Title property editor";
```

You can specify different help texts for properties that belong to questions, pages, and the survey itself:

```js
translations.pehelp.survey = { 
  title: "A hint for the Title property editor of the survey"
};
translations.pehelp.page = { 
  title: "A hint for the Title property editor of all pages"
};
translations.pehelp.question = { 
  title: "A hint for the Title property editor of all questions"
};
```

You can also set specific help texts for properties that belong to a certain [question type](https://surveyjs.io/form-library/documentation/api-reference/question#getType):

```js
translations.pehelp.file = { 
  title: "A hint for the Title property editor in File Upload questions"
};
translations.pehelp.comment = { 
  title: "A hint for the Title property editor in Long Text questions"
};
```

## Add Custom Properties to the Property Grid

Survey Creator uses SurveyJS Form Library to render most of the UI elements. The main benefit of this approach is that Form Library supports native rendering in all frameworks, and Survey Creator receives this functionality automatically. Another advantage is that you can customize Survey Creator UI elements as you would customize surveys. For example, Property Grid is a one-page survey in which every property is a question. To introduce a new or override an existing property editor, you need to define a custom question JSON configuration and implement functions that survey events call internally. Refer to the following help topic in the Form Library documentation for more information:

[Add Custom Properties](/form-library/documentation/customize-question-types/add-custom-properties-to-a-form (linkStyle))
