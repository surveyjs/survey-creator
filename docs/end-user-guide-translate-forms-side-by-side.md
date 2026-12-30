---
title: Translate Forms Side by Side in the Translations Tab
description: Learn how to translate SurveyJS forms one language pair at a time in the side-by-side mode of the Translations tab, using either the Form view or the Grid view.
---

# Translate Forms in the Translations Tab (Side-by-Side Mode)

The Translations tab in Survey Creator allows you to translate question titles, answer choices, and other form text. It offers two modes. In **table mode**, you edit translations for several languages in a single table. In **side-by-side mode**, you work on one target language at a time.

This guide covers side-by-side mode. You choose a source language and a target language, then edit the translations with the source text displayed alongside them.

<img src="images/eud-localization-sbs-overview.png" width="1544" height="910" alt="Side-by-side mode in the Translations tab">

For instructions on table mode, refer to the following guide:

[Translate Forms in the Translations Tab (Table Mode)](/survey-creator/documentation/end-user-guide/translations-tab (linkStyle))

> If several people work on translations for the same form, try our [Multi-User Form Editing](/survey-creator/examples/collaborative-survey-creator/) demo to see how multiple users can add and edit translations simultaneously. This feature is available to Enterprise license holders and requires integration and configuration by your development team.

## About Survey Localization

Survey localization in SurveyJS covers two types of text:
 
- Survey UI elements\
Built-in buttons and messages, such as **Next**, **Previous**, **Submit**, or "This question is required". These elements are translated automatically and appear in the selected language without any extra setup.

- Survey content\
Question titles, descriptions, placeholders, answer choices, and other custom texts. You translate them yourself.
 
Before adding translations, create a form in the default language (usually English). If a translation is missing, respondents see the corresponding text in the default language.

## Select the Source and Target Languages

To start translating your form in side-by-side mode, follow these steps:

1. Open the Translations tab.
2. In the **Source language** dropdown, select the language you want to translate from. In most cases, this is the default language.
3. In the **Target language** dropdown, select the language you want to translate into.

<img src="images/eud-localization-sbs-select-languages.png" width="1544" height="910" alt="Selecting the source and target languages">

To translate into another language, select it in the **Target language** dropdown. Translations you've already entered are saved.

## Choose a View

Side-by-side mode offers two views: **Form** and **Grid**. To switch between them, use the **View** switcher at the top of the **Languages** panel. Both views show the same texts, and changes made in one view appear in the other.

Your development team decides which view opens first. In most cases, it is the default Form view.

<img src="images/eud-localization-sbs-view-switcher.png" width="1544" height="910" alt="Switching between the Form and Grid views">

### Translate in the Form View

Use the Form view to check how translations fit into the survey layout. For example, you can spot texts that are too long for their space or that read unclearly next to their question.

The Form view displays two copies of your form next to each other:

- On the left, the form in the source language. It is read-only and serves as a reference.
- On the right, the form in the target language. You can edit it. Each element in the target form shows how many of its texts are translated.

To translate a text, click it in the target form and type the translation. All changes are saved automatically. To switch to another page of the survey, use the page menu at the top of the tab.

<img src="images/eud-localization-sbs-form-view.png" width="1544" height="910" alt="Translating texts in the Form view">

### Translate in the Grid View

The Grid view is helpful when you want to go through all texts quickly, one after another, without looking at the form layout. It displays survey texts in a table, either from all pages or from a specific page.

The table contains the following columns:

- **Element** &ndash; The survey element the text belongs to.
- **String** &ndash; The type of text, such as a question title, a description, or an answer choice.
- **Source** &ndash; The text in the selected source language.
- **Target** &ndash; The translation in the selected target language.

Each row represents a single text string. To translate it, type the translation into the cell in the target language column. All changes are saved automatically.

<img src="images/eud-localization-sbs-grid-view.png" width="1544" height="910" alt="Translating texts in the Grid view">

Initially, the Grid view shows only your custom survey content (question titles, descriptions, answer choices). To translate SurveyJS interface text (for example, placeholders, button captions, or error messages), change the filter from **Used Strings Only** to **All Strings**.

<img src="images/eud-all-strings.png" width="1544" height="910" alt="Filtering translation strings in the Grid view">

## Import or Export Translation Strings to CSV

If your team works on translations in different locations or offline, you can export survey texts to a CSV file and import translations back. Both actions are available in the Form and Grid views.

In the **Actions** section of the **Languages** panel, click **Download as CSV** to download the survey texts for translation, or click **Import from CSV** to upload translated texts back into the survey.

<img src="images/eud-localization-sbs-import-export.png" width="1544" height="910" alt="Importing and exporting translation strings">

## Delete a Language from the Survey

To remove all translations for the selected target language, click **Clear All** in the **Languages** panel and confirm the action in the dialog.

<img src="images/eud-clear-all-translations.png" width="1544" height="910" alt="Clearing all translations for a language">

If you need to restore the deleted translations, click **Undo** on the toolbar.

## AI-Assisted Translation

> This feature must be configured by your development team.

AI-assisted translation allows you to generate translations for the selected target language automatically in just a few steps:

1. Select the source and target languages.
2. Click **Auto-translate All**.
3. Review the generated translations in the Form or Grid view and edit them as needed.

<img src="images/eud-localization-sbs-autotranslate.png" width="1544" height="910" alt="Auto-translating survey texts in side-by-side mode">

## See Also

- [Translate Forms in the Translations Tab (Table Mode)](/survey-creator/documentation/end-user-guide/translations-tab)
- [Translate Forms in the Designer Tab](/survey-creator/documentation/end-user-guide/translate-forms-in-designer-tab)
