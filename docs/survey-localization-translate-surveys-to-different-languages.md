---
title: Survey Creator Localization & Globalization Guide | Translate Surveys & UI
description: Make your surveys accessible in multiple languages effortlessly. Learn how to localize Survey Creator's user interface and surveys with this comprehensive guide. Discover how to enable localization, switch between locales, override translations, and create custom dictionaries.
---

# Localization & Globalization

This article describes how to localize the Survey Creator UI and give users the ability to localize their forms and surveys.

## Localize Survey Creator UI

### Available Languages

Survey Creator UI is translated into over 30 languages. We ship these translations as [dictionary files](https://github.com/surveyjs/survey-creator/tree/90de47d2c9da49b06a7f97414026d70f7acf05c6/packages/survey-creator-core/src/localization) maintained by the community. Some strings are marked `[Auto-translated]`, which means they were translated from English using <a href="https://learn.microsoft.com/en-us/azure/ai-services/translator/" target="_blank">Azure AI Translator by Microsoft</a>. You can [override individual translations](#override-individual-translations) to change their wording.

If your language is not included, use the [English dictionary](https://github.com/surveyjs/survey-creator/blob/master/packages/survey-creator-core/src/localization/english.ts) as a starting point. Copy its keys, provide translated strings, and [register a custom locale](#create-a-custom-locale) in your application.

You can share new dictionaries or improvements to existing translations by submitting a pull request to the [`survey-creator` repository](https://github.com/surveyjs/survey-creator). Follow the [dictionary contribution instructions](https://github.com/surveyjs/survey-creator/blob/master/packages/survey-creator-core/src/localization/readme.md) to add your translations to the library.

### Enable Localization and Switch Between Locales

The localization engine that works with dictionaries is available as a separate script/module. This script/module imports dictionaries for all languages. Reference this script in the `<head>` tag of your page or import this module into the component that renders Survey Creator:

```html
<script src="https://unpkg.com/survey-creator-core/survey-creator-core.i18n.min.js"></script>
```

```js
import "survey-creator-core/survey-creator-core.i18n";
```

Alternatively, you can reference or import only the dictionaries you need:

```html
<script src="https://unpkg.com/survey-creator-core/i18n/french.min.js"></script>
<script src="https://unpkg.com/survey-creator-core/i18n/german.min.js"></script>
<script src="https://unpkg.com/survey-creator-core/i18n/italian.min.js"></script>
```

```js
import "survey-creator-core/i18n/french";
import "survey-creator-core/i18n/german";
import "survey-creator-core/i18n/italian";
```

The default language for UI elements is English. To select another language, set the `currentLocale` property or Survey Creator's [`locale`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#locale) property. For example, the following code translates the Survey Creator UI to French:

```js
SurveyCreator.editorLocalization.currentLocale = "fr";

// In modular applications:
import { editorLocalization } from "survey-creator-core";
import "survey-creator-core/i18n/french";
editorLocalization.currentLocale = "fr";
// ----- or -----
creator.locale = "fr";
```

### Override Individual Translations

You can modify individual translation strings. Call the `getLocaleStrings(locale)` method to get an object with locale translations. Refer to any [dictionary file](https://github.com/surveyjs/survey-creator/tree/90de47d2c9da49b06a7f97414026d70f7acf05c6/packages/survey-creator-core/src/localization) for information about the structure of this object. To modify a translation string, change the corresponding object property:

```js
// Get English translations
const translations = SurveyCreatorCore.getLocaleStrings("en");
// In modular applications
import { getLocaleStrings } from "survey-creator-core";
const translations = getLocaleStrings("en");

// Change text for the `visible` property in Property Grid
translations.p.visible = "Is visible";
// Change text for the `visible` property in Modal Editor
translations.pe.visible = "Is element visible?";
// Change the JSON Editor tab name
translations.ed.jsonEditor = "Edit As Text";
```

[Demo: Survey Creator Interface Localization](/survey-creator/examples/survey-creator-interface-localization/ (linkStyle))

### Create a Custom Locale

A custom locale allows you to change multiple translations in a batch or translate the Survey Creator UI to a new language. To create a custom locale, use the following instructions: [Add a New Dictionary](https://github.com/surveyjs/survey-creator/tree/90de47d2c9da49b06a7f97414026d70f7acf05c6/packages/survey-creator-core/src/localization#add-a-new-dictionary).

To apply a custom locale, assign the locale's ID to the `currentLocale` property or Survey Creator's [`locale`](https://surveyjs.io/survey-creator/documentation/api-reference/survey-creator#locale) property:

```js
import { editorLocalization } from "survey-creator-core";
// ...
// Activate the custom locale
editorLocalization.currentLocale = "customlocale";
// ----- or -----
creator.locale = "customlocale";
```

If any translation strings are missing in your custom locale, they will be taken from the default English locale. You can specify the `defaultLocale` property to use another locale as default:

```js
editorLocalization.defaultLocale = "fr";
```

## Localize Survey Contents

Multilingual surveys let respondents provide answers in their preferred language, helping you reach a wider audience. To create a multilingual survey in Survey Creator, translate question titles, answer choices, and other custom text in the **Translations** tab. Survey Creator stores these translations in the survey JSON schema.

### Configure Survey Languages

A survey contains custom text (for example, question titles and answer choices) and built-in text (for instance, navigation button captions and standard validation messages). Custom text is translated by survey authors; translations for built-in text come from [localization dictionaries](https://github.com/surveyjs/survey-library/tree/9f2d0b9ecc234224faf8a56342b5f57f89184772/packages/survey-core/src/localization). Load all dictionaries with either the following script or module:

```html
<script src="https://unpkg.com/survey-core/survey.i18n.min.js"></script>
```

```js
import "survey-core/survey.i18n";
```

Alternatively, you can reference or import only the dictionaries you need:

```html
<script src="https://unpkg.com/survey-core/i18n/french.min.js"></script>
<script src="https://unpkg.com/survey-core/i18n/german.min.js"></script>
<script src="https://unpkg.com/survey-core/i18n/italian.min.js"></script>
```

```js
import "survey-core/i18n/french";
import "survey-core/i18n/german";
import "survey-core/i18n/italian";
```

English is the default language for all survey text. If authors write the original text in another language, set `surveyLocalization.defaultLocale` to use that language as the fallback for missing translations. You can also limit the list of languages for which survey authors can add translations. To do this, assign an array of white-listed locale codes to `surveyLocalization.supportedLocales`.

```js
import { surveyLocalization } from "survey-core";

surveyLocalization.defaultLocale = "de";
surveyLocalization.supportedLocales = ["de", "en", "fr"];
```

### Enable the Translations Tab

To enable the Translations tab, set the [`showTranslationTab`](/survey-creator/documentation/api-reference/icreatoroptions#showTranslationTab) property to `true` in the options passed to the Survey Creator constructor:

```js
import { SurveyCreatorModel } from "survey-creator-core";

const creatorOptions = {
  showTranslationTab: true
};
const creator = new SurveyCreatorModel(creatorOptions);
```

The Translations tab offers two modes: a side-by-side mode for translating into one language at a time, and a table mode for editing multiple languages at once.

#### Translate a Survey Side by Side

In side-by-side mode, authors translate from one source language into one target language at a time. To choose the languages, use the **Source language** and **Target language** drop-down menus.

Side-by-side mode supports two views: **Form** and **Grid**. In Form view, authors can see the read-only source form while they edit translations in the target form:

<img src="images/translation-side-by-side-form-view.png" alt="Translations tab in side-by-side mode with form view" width="1544" height="662">

In Grid view, authors edit the same strings in a table with a source column and a target column.

<img src="images/translation-side-by-side-grid-view.png" alt="Translations tab in side-by-side mode with grid view" width="1544" height="662">

To enable the side-by-side mode, set the [`translationMode`](/survey-creator/documentation/api-reference/survey-creator#translationMode) property to `"sideBySide"`. In addition, you can specify the [`translationSideBySideView`](/survey-creator/documentation/api-reference/survey-creator#translationSideBySideView) property to control whether the Translations tab opens in Form view (the default) or Grid view:

```js
import { SurveyCreatorModel } from "survey-creator-core";

const creatorOptions = {
  showTranslationTab: true,
  translationMode: "sideBySide",
  translationSideBySideView: "grid"
};
const creator = new SurveyCreatorModel(creatorOptions);
```

[Demo: Side-by-Side Translation](/survey-creator/examples/create-multilingual-forms/ (linkStyle))

#### Edit Multiple Languages in a Table

Survey authors can review and edit several languages in a single table. In the **Languages** panel, authors can add the languages they want to work with. Each selected language gets its own column, so authors can compare translations and edit them directly in the cells. This mode is used by default.

<img src="images/translation-multiple-languages.png" alt="Translations tab in multi-language table mode" width="1544" height="632">

[Demo: Multi-Language Table](/survey-creator/examples/edit-multiple-languages-in-table/ (linkStyle))

### Select the Default Survey Language

After adding translations, authors can set the language respondents see when the survey opens. To do this, open the survey settings in the Property Grid, go to the **General** category, and use the **Select a survey language** dropdown.

<img src="images/translation-select-default-language.png" alt="Select a default language for a survey" width="1544" height="648">

A locale code corresponding to the selected language is saved in the survey's [`locale`](/form-library/documentation/api-reference/survey-data-model#locale) property. A survey without a selected locale uses `surveyLocalization.defaultLocale`.

### Enable Machine Translation

Machine translation uses a translation service, such as Microsoft Translator, or an AI service to fill in missing translations for a selected target language.

> Survey Creator does not include a machine translation service out of the box. Our component only provides a UI for calling the service API.

To make machine translation available in the Translations tab, handle the [`onMachineTranslate`](/survey-creator/documentation/api-reference/survey-creator#onMachineTranslate) event and forward the request to your translation service. Send the source and target locale codes (`options.fromLocale` and `options.toLocale`) along with the source strings (`options.strings`). Pass the translated strings to `options.callback` in the same order as the input strings:

```ts
import { SurveyCreatorModel } from "survey-creator-core";
const creatorOptions = { /* ... */ };
const creator = new SurveyCreatorModel(creatorOptions);

const apiKey = "<your-microsoft-translator-api-key>";
const resourceRegion = "<your-azure-region>";
const endpoint = "https://api.cognitive.microsofttranslator.com";
creator.onMachineTranslate.add((_, options) => {
  // Prepare strings for Microsoft Translator as an array of objects: [{ Text: "text to translate" }]
  const data = [];
  options.strings.forEach(str => { data.push({ Text: str }); });
  // Include required locales in the URL
  const params = "api-version=3.0&from=" + options.fromLocale + "&to=" + options.toLocale;
  const url = endpoint + "/translate?" + params;
  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Ocp-Apim-Subscription-Key": apiKey,
      "Ocp-Apim-Subscription-Region": resourceRegion,
      "X-ClientTraceId": crypto.randomUUID()
    },
    body: JSON.stringify(data)
  }).then(response => response.json())
    .then(data => {
      // Convert data received from Microsoft Translator to a flat array
      const translatedStrings = [];
      for (let i = 0; i < data.length; i++) {
        translatedStrings.push(data[i].translations[0].text);
      }
      // Pass translated strings to Survey Creator
      options.callback(translatedStrings);

    }).catch(error => {
      // If translation was unsuccessful:
      options.callback();
      alert("Could not translate strings to the " + options.toLocale + " locale");
    });
});
```

To run machine translation in side-by-side mode, select a target language in the **Languages** panel and click **Auto-translate All**. In multi-language table mode, open the translation dialog from the language's row and click **Auto-translate All**. Review the translations in the dialog, then click **Apply** to save them to the survey.

[Demo: Side-by-Side Translation](/survey-creator/examples/create-multilingual-forms/ (linkStyle))

[Demo: Multi-Language Table](/survey-creator/examples/edit-multiple-languages-in-table/ (linkStyle))

Enable [`clearTranslationsOnSourceTextChange`](/survey-creator/documentation/api-reference/icreatoroptions#clearTranslationsOnSourceTextChange) so that Survey Creator clears a string's translations in other languages when authors edit the source text. Authors can then run machine translation again for the updated text.

```js
import { SurveyCreatorModel } from "survey-creator-core";

const creatorOptions = {
  showTranslationTab: true,
  // ...
  clearTranslationsOnSourceTextChange: true
};
const creator = new SurveyCreatorModel(creatorOptions);
```

[Demo: AI-Powered Translation](/survey-creator/examples/ai-translation/ (linkStyle))