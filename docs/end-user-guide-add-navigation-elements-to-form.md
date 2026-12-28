---
title: How to Add Navigation Elements to Your Form
description: In this guide, we'll show how to add and configure all navigation elements available in SurveyJS Form Builder, including navigation buttons, side navigation (table of contents), and a progress bar.
---

# How to Add Navigation Elements to Your Form

## About Form Navigation Elements

Navigation within a form refers to the process of moving through different sections or fields of a form while filling it out. Form navigation ensures that users can easily progress through the form or return to a desired section or question at any time. In most cases, form navigation involves switching between form pages using the "Next" and "Previous" navigation buttons or the auto-advance feature.

When dealing with complex multi-page forms, respondents can use side navigation (table of contents) or tabs that represent pages to switch easily between different parts of a form. Another type of form navigation is a progress bar that indicates the remaining number of pages or questions.

In this guide, we'll show how to add and configure all navigation elements available in SurveyJS Form Builder.

## Navigation Buttons

### Change Button Labels

In the default setting, any multi-page form created in SurveyJS Form Builder has three navigation buttons: **Next** and **Previous** for moving forward or backward through the form, and **Complete** for form data submission. Certain use cases might require different button labels. For example, instead of "Complete", you might want the button to display "Register", "Submit", or "Confirm".

To modify the default button label, follow these steps:

1. At the top of the Property Grid, select **Survey** to switch to the survey-level settings. 
2. Under **Navigation**, locate the input fields that contain the default button text: **"Previous Page" button text**, **"Next Page" button text** and **"Complete Survey" button text**.
3. Enter a new value in any or all the fields to update their button labels.

<img src="images/eud-rename-buttons.png" alt='How to rename navigation button labels' width="1544" height="598">

### Hide the Previous Page Button

If you don't want respondents to revise or change their answers, you can hide the Previous button by unselecting the **Show the "Previous Page" button** checkbox under **Navigation**. In this case, the respondents can only move sequentially from one field to the next without being able to move backwards.

<img src="images/eud-hide-previous-page-button.png" alt='How to hide the Previous Page button' width="1544" height="602">

### Hide All Navigation Buttons

For complex multi-page forms with conditional branching, where you want to ensure that the form content is revealed gradually, it might be necessary to hide the navigation buttons. This way, users will only be able to follow the intended flow without jumping ahead. 

To hide the navigation buttons for the entire form, follow these steps:

1. At the top of the Property Grid, select **Survey** to switch to the survey-level settings. 
2. Under **Navigation**, locate the **Show navigation buttons** checkbox and unselect it.

<img src="images/eud-hide-navigation-buttons.png" alt='How to hide navigation buttons' width="1544" height="602">

You can also set the visibility of the navigation buttons for individual pages. A page-level button visibility rule overrides the same rule defined for the entire form.

To hide the navigation buttons for an individual page, follow these steps:

1. At the top of the Property Grid, select the ID of the page on which you want to hide the navigation elements. This action will display the page settings in the Property Grid. 
2. Under **Navigation**, locate the **Show navigation buttons** property.
3. Select **Disabled**. The **Inherit** option applies a survey-level setting (defaults to visible, aligned to the bottom).

<img src="images/eud-page-navigation-buttons.png" alt='How to hide navigation buttons for a particular page' width="1544" height="540">

### Auto-Advance

If you hide the navigation buttons, enable the auto-advance feature by selecting the **Auto-advance to the next page** checkbox. This feature allows the form to advance to the next page automatically after a respondent answers all questions on the current page.

Note that a survey with auto-advance enabled is also completed automatically. If you want to disable this behavior, unselect the **Complete the survey automatically** checkbox.

<img src="images/eud-auto-advance.png" alt='How to enable the auto-advance feature' width="1544" height="606">

### Review and Edit Responses Before Submit

Before submitting the form, respondents can review their answers on the preview page. The preview page groups questions by survey page and displays each group in a panel. Each panel has an **Edit** button that takes respondents back to the corresponding page to make changes.

<img src="images/preview-page.png" alt='Preview page' width="772" height="606">

To add the preview page to your form, do the following:

1. At the top of the Property Grid, select **Survey** to switch to the survey-level settings. 
2. Switch to the **Navigation** category.
3. Under **Navigation**, select **Preview answers before submitting** to enable the preview page.
4. Use **Preview mode** to choose between **Show all questions** and **Show answered questions only**.
5. Use **"Preview Answers" button text** and **"Edit Answer" button text** to change the labels of the **Preview** and **Edit** buttons.

<img src="images/eud-enable-preview-page.png" alt='Enable Preview Page' width="1544" height="658">

If your survey displays a [table of contents](#side-navigation-table-of-contents) or a [page-based progress bar](#progress-bar-type), you can show the preview page in them as follows:

1. Select **Show the preview page in navigation** to add the preview page as the final step.
2. Use **Preview page title in navigation** to customize the step's label.
3. Select **Display navigation text in the progress bar** to show the label as well as other navigation titles in the progress bar.

<img src="images/eud-add-preview-to-navigation.png" alt='Add the Preview Page to the progress bar and table of contents' width="1544" height="676">

## Side Navigation (Table of Contents)

The table of contents (TOC) appears on the side of a form or survey and displays a list of all form pages. It can be combined with other navigation types to provide users with multiple ways to navigate through the form or survey.

<img src="images/table-of-contents.png" alt="Table of contents in SurveyJS Form Library" width="1544" height="726">

To enable side navigation, follow these steps:

1. At the top of the Property Grid, select **Survey** to switch to the survey-level settings. 
2. Under **Navigation**, locate the **Show table of contents (TOC)** checkbox and select it.
3. Use the **TOC alignment** property to switch between **Left** (default value) and **Right** location of the side navigation.

<img src="images/eud-side-navigation.png" alt='Configure side nagivation in Survey Creator' width="1544" height="616">

## Progress Bar

A progress bar allows users to see how far along they are toward completing the form or survey. It can show the number of questions or pages completed out of the total.

<img src="images/progress-bar.png" alt="Progress bar in SurveyJS Form Library" width="1544" height="616">

### Enable the Progress Bar

To enable the progress bar, follow the steps below:

1. At the top of the Property Grid, select **Survey** to switch to the survey-level settings. 
2. Under **Navigation**, select the **Show the progress bar** checkbox.
3. Locate and open the **Progress bar type** dropdown.
4. In the dropdown, select the kind of information the progress bar should display: **Completed pages** (default), **Answered questions**, **Answered required questions**, or **Valid answers** (counts required and correct answers).

<img src="images/eud-enable-progress-bar.png" alt='Select progress bar type' width="1544" height="616">

### Progress Bar Alignment

The progress bar can be displayed at the following locations:

- Above the header
- Below the header
- Bottom of the form content
- Top and bottom of the form content
- Auto &ndash; Displays the progress bar below the header if the header has a background image or color. Otherwise, the progress bar is displayed above the header.

To set the progress bar alignment, select one of those location options in the **Progress bar alignment** dropdown:

<img src="images/eud-progress-bar-alignment.png" alt='Progress bar alignment option' width="1544" height="616">

### Progress Bar View

When **Progress bar type** is **Completed pages**, the progress bar represents each page as a step. By default, the steps appear as circles connected by a line. You can make the following adjustments to the progress bar's appearance:

1. Select **Display navigation text in the progress bar** to show page titles.
2. Use **Navigation text alignment** to position the titles above, below, or inline with the steps.
3. Select **Display page numbers in progress bar** to show a number inside each step.

<img src="images/eud-page-numbers-names.png" alt='Display page titles and numbers in the progress bar' width="1544" height="608">
