---
title: Translate Forms in the Translations Tab (Table Mode)
description: Learn how to localize SurveyJS forms in the table mode of the Translations tab—a grid-based interface designed for multi-language surveys and collaborative translation workflows.
---
 
# Translate Forms in the Translations Tab (Table Mode)
 
The Translations tab in Survey Creator allows you to translate question titles, answer choices, and other form text. It offers two modes. In **table mode**, you edit translations for several languages in a single table. In **side-by-side mode**, you work on one target language at a time.

This guide covers table mode. Each row shows a piece of form text, and each language you add gets its own column. You can enter translations directly in the cells and compare translations for the same text across languages.

<img src="images/eud-localization-translation-tab.png" width="1544" height="912" alt="Translations tab - Table mode">

For instructions on side-by-side mode, refer to the following guide:

[Translate Forms in the Translations Tab (Side-by-Side Mode)](/survey-creator/documentation/end-user-guide/translate-forms-side-by-side (linkStyle))

> If several people work on translations for the same form, try our [Multi-User Form Editing](/survey-creator/examples/collaborative-survey-creator/) demo to see how multiple users can add and edit translations simultaneously. This feature is available to Enterprise license holders and requires integration and configuration by your development team.

## About Survey Localization
 
Survey localization in SurveyJS covers two types of text:
 
- Survey UI elements\
Built-in buttons and messages, such as **Next**, **Previous**, **Submit**, or "This question is required". These elements are translated automatically and appear in the selected language without any extra setup.

- Survey content\
Question titles, descriptions, placeholders, answer choices, and other custom texts. You translate them yourself.
 
Before adding translations, create a form in the default language (usually English). If a translation is missing, respondents see the corresponding text in the default language.

## Add Languages to the Table

To start translating your form, follow these steps:

1. Open the Translations tab.
2. In the **Languages** panel, click the **Add Language** icon above the **Languages** list.
3. Select a target language.
4. Repeat steps 2&ndash;3 for each additional language.

<img src="images/eud-localization-select-locale.png" width="1544" height="636" alt="Add a language in the Translations tab">

The table contains the following columns:
 
- **Element** &ndash; The survey element the text belongs to.
- **String** &ndash; The type of text, such as a question title, a description, or an answer choice.
- **Source** &ndash; The text in the default language, which is usually English.
- **Target** &ndash; One column for each language you've added.
 
Each row represents a single text string for translation. Cells for newly added languages display fallback values in grey&mdash;either texts from the default language or default SurveyJS strings (for example, standard validation messages).

<img src="images/eud-localization-add-languages.png" width="1544" height="900" alt="Selected languages in the translation grid">

## Enter Translations

You can type translations for each language directly into the table cells. All changes are saved automatically.

<img src="images/eud-localization-translate-texts.png" width="1544" height="908" alt="Entering translations">

## Filter Translation Strings

By default, the translation table shows text for every page and element in the survey. To work on a specific page, just select it from the page menu at the top.

<img src="images/eud-localization-navigate-by-pages.png" width="1544" height="636" alt="Filtering translation strings by page">

Initially, the table shows only your custom survey content (question titles, descriptions, answer choices). To translate SurveyJS interface text (for example, placeholders, button captions, or error messages), change the filter from **Used Strings Only** to **All Strings**.

<img src="images/eud-localization-translate-unused-strings.png" width="1544" height="910" alt="Displaying all translatable strings">

## Import or Export Translation Strings to CSV

If your team works on translations in different locations or offline, you can export survey texts to a CSV file and import translations back.

In the **Actions** section of the **Languages** panel, click **Download as CSV** to download the survey texts for translation, or click **Import from CSV** to upload translated texts back into the survey.

<img src="images/eud-localization-import-export.png" width="1544" height="636" alt="Import and export translation strings">

## Hide Languages from the Table

To reduce visual clutter and focus on specific languages, uncheck unwanted languages in the **Languages** list. This hides the corresponding columns in the table but does not remove translations from the survey.

<img src="images/eud-localization-hide-locales.png" width="1544" height="636" alt="Hiding languages in the table">

## Delete a Language from the Survey

To remove translations for a specific language, click the **Remove** (trash bin) icon next to the language name in the **Languages** list and click **OK** to confirm the deletion.

<img src="images/eud-localization-remove-translation.png" width="1544" height="826" alt="Removing a language">

If you need to restore the deleted translations, click **Undo** on the toolbar.

## AI-Assisted Translation

> This feature must be configured by your development team.

AI-assisted translation allows you to generate translations automatically in just a few steps:

1. [Add a new language to the table](#add-languages-to-the-table).
2. In the **Languages** list, find the language you added and click its **Auto-translate All** icon to open the translation dialog.

<img src="images/eud-localization-autotranslate-all.png" width="1544" height="544" alt="Auto-translation">

3. In the dialog, check the source language in the **Translate from** dropdown and change it if needed.
4. Click **Auto-translate All**. The generated translations appear in the dialog's table.

<img src="images/eud-localization-autotranslate-all-dialog.png" width="1544" height="910" alt="Auto-translation dialog">

5. Review the translations and edit them as needed.
6. Click **Apply** to save the translations to your survey.

## See Also

- [Translate Forms in the Translations Tab (Side-by-Side Mode)](/survey-creator/documentation/end-user-guide/translate-forms-side-by-side)
- [Translate Forms in the Designer Tab](/survey-creator/documentation/end-user-guide/translate-forms-in-designer-tab)
