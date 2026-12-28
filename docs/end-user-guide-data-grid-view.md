---
title: How to Build a Data Grid with Paging, Sorting, and Filtering
description: Follow the steps below to turn a Dynamic Matrix into a read-only data grid with paging, sorting, search, quick filters, and filter presets. | SurveyJS End-User Documentation
---
# How to Build a Data Grid with Paging, Sorting, and Filtering

## About Data Grid

A **data grid** is a table view that lets users browse, sort, search, and filter a large set of records rather than entering new data. To build a data grid in SurveyJS, use a matrix question. Enable paging and sorting in the matrix and connect it to a **Filter** question so that users can search and filter records. The result works like a lightweight records view embedded in your form.

Data grids are especially useful when:

- A table contains more rows than users can comfortably scan at once.
- Users need to find a specific record by name, ID, or other parameter.
- Users often look at the same subset of records, for example, overdue or approved items.
- You want to show existing data for review rather than collect new answers.

In this guide, you will configure a data grid for an accounts payable review. The grid lists vendor invoices and lets reviewers page through them, sort and search by selected fields, and switch between predefined views such as "Overdue" using filter presets. The full survey JSON schema is available at the end of this guide.

## Supported Question Types

You can build a data grid with either of the following question types:

- [Dynamic Matrix](/survey-creator/documentation/end-user-guide/user-interface#dynamic-matrix)
- [Multi-Select Matrix](/survey-creator/documentation/end-user-guide/user-interface#multi-select-matrix)

## Prerequisites

This guide focuses on configuring the data grid view. It assumes that your form already contains a question populated with records. In this example, this question is a **Dynamic Matrix** named `invoices` that contains twelve vendor invoices. Each row has five columns (**Invoice #**, **Vendor**, **Due date**, **Amount (USD)**, and **Status**) and an expandable details section with **GL account**, **Cost center**, **Payment terms**, and other fields.

<video src="images/eud-raw-matrix.mp4" autoplay muted playsinline loop style="width: 100%"></video>

## How to Enable Paging

Paging splits a long table into pages and adds navigation controls below it. To enable it in a Dynamic Matrix, follow these steps:

1. Select the Dynamic Matrix question on the design surface.
2. Switch to the **Rows** category.
3. In the **Rows per page** setting, enter a whole number greater than zero, such as `5`.

<img src="images/eud-data-grid-2-902.png" alt='Set the number of rows per page' width="1544" height="902">

## How to Configure Sorting

Sorting lets users reorder rows by one or more columns. You can also specify a default sort order that applies when the form opens.

To configure sorting in a Dynamic Matrix, do the following:

1. In the **Rows** category, enable **Allow users to sort rows**.
2. In the **Maximum sort levels** setting, enter a whole number greater than zero, such as `2`. With a value of `2`, users can sort by up to two columns at a time.
3. In the **Show sort bar** setting, select **Always**. The sort bar is displayed above the table and shows the current sort order.
4. Optionally, specify the default sort order:
   1. Locate the **Default sort order** setting and click **Add sort level**.
   2. Under **Sort by**, select a matrix column or a field from the row details section. Under **Order**, select a sort direction. For example, choose **Amount (USD)** and **Descending** to show the highest invoice amounts first.
5. Enable **Alternate row colors** to make long tables easier to read.

<img src="images/eud-data-grid-3-902.png" alt='Configure sorting settings and alternate row colors' width="1544" height="902">

## How to Add a Filter

Filtering is configured in a separate **Filter** question that you connect to the data grid. In this question, you can set up quick filters and reusable filter presets, and choose which fields the search bar looks through. The Filter question also displays an **All Filters** button that opens a dialog where users can apply and edit filters and filter presets.

### Connect the Filter Question to the Data Grid

1. Drag the **Filter** question from the Toolbox and drop it above the Dynamic Matrix question.
2. In the **General** category, assign the **Question name** (for example, `invoice-filter`) and a user-friendly **Question title** (for example, `"Filter invoices"`).

<img src="images/eud-data-grid-4-910.png" alt='Add a Filter question and specify its name and title' width="1544" height="910">

3. Switch to the **Filter Settings** category.
4. In the **Question to filter** setting, select the question with records (`invoices`).

Once you select the question, the **Filter fields** table is populated with all matrix columns and row details fields.

<img src="images/eud-data-grid-5-902.png" alt='Select the question to filter' width="1544" height="902">

### Choose Filter Fields

Users can filter records using the **All Filters** pop-up window or quick filters displayed under the search bar. By default, all filter fields are available in both UI elements. You can hide individual fields from quick filters while keeping them available in **All Filters**. You can also remove a filter field entirely to hide it from both places.

To hide a field from quick filters, follow these steps:

1. In the **Filter fields** table, locate the field you want to hide.
2. Click the **Pen** icon next to the field to expand its settings.
3. Clear the **Show in quick filters** checkbox.
4. Repeat these steps for other fields. In this example, quick filters are hidden for `costCenter`, `invoiceDate`, and `notes`.

<img src="images/eud-data-grid-7-902.png" alt='Hide fields from quick filters' width="1544" height="902">

If you want to remove a field completely, click the **Remove** icon next to it in the **Filter fields** table. In this example, the `glAccount`, `terms`, and `poNumber` fields are removed.

<img src="images/eud-data-grid-6-910.png" alt='Remove fields from the Filter fields table' width="1544" height="910">

If you just removed a field by mistake, click **Undo** in the toolbar to restore it. To start over, clear the **Question to filter** setting, then select the same question again.

### Configure the Search Bar

The search bar lets users find records by typing a keyword. By default, it searches across all filter fields. To make search results more precise, limit the search to specific fields:

1. In the **Fields to search** setting, select the fields users can search, for example, **Vendor** and **Invoice #**.
2. Optionally, change the **Search placeholder text**. With **Vendor** and **Invoice #** selected, the default text is `Search by Vendor or Invoice #`. In this example, we change it to `Search by Vendor and Invoice number only`.

<img src="images/eud-data-grid-8-902.png" alt='Specify fields to search and the search placeholder text' width="1544" height="902">

### Create Filter Presets

Filter presets are predefined filters that users can apply with a single click. Each preset is based on a filter expression.

To add and configure filter presets, follow the steps below:

1. Switch to the **Filter Presets** category.
2. Click **Add preset**.
3. Specify the **Preset name** (for example, `approved-500`) and **Preset title** (for example, "Approved, $500+").
4. Click the **Pen** icon to expand the preset settings.
5. In the **Filter expression** setting, enter the following expression: `{status} = 'approved' and {amount} >= 500`. Here, `{status}` and `{amount}` are field names, and `'approved'` is the choice value of the **Approved** status. This preset displays approved invoices with an amount of $500 or more.

<img src="images/eud-data-grid-9-902.png" alt='Create a filter preset for approved invoices of $500 or more' width="1544" height="902">

6. Click **Add preset** again and specify the **Preset name** (`overdue`) and **Preset title** ("Overdue").
7. Expand the preset settings and enter the following **Filter expression**: `{dueDate} < today() and {status} != 'paid'`. This preset displays unpaid invoices with a due date earlier than today. The `today()` function returns the current date.
8. Optionally, use the **Default preset** setting to choose which preset applies automatically when the form opens. In this example, select **Overdue**.

<img src="images/eud-data-grid-10-902.png" alt='Create the Overdue preset and set it as default' width="1544" height="902">

For more information about the operators and functions you can use in filter expressions, refer to the following guide: 

[Expression Syntax](/survey-creator/documentation/end-user-guide/expression-syntax (linkStyle))

## How to Make the Data Grid Read-Only

Since a data grid is a view for working with existing records rather than an input field for collecting data, you should make the grid read-only as follows:

1. Select the Dynamic Matrix question and switch to the **General** category.
2. Enable **Read-only**.
3. Under **Read-only mode**, select **View**. In this mode, cell values are displayed as plain text instead of disabled input fields.

<img src="images/eud-data-grid-11-902.png" alt='Make the Dynamic Matrix read-only and display it in View mode' width="1544" height="902">

If your survey is only for browsing the data grid, you can hide the navigation buttons so that users cannot click **Complete** to end the survey:

1. In the survey tree at the top of the Property Grid, select **Survey** to open survey-level settings.
2. Switch to the **Navigation** category.
3. Clear the **Show navigation buttons** checkbox.

<img src="images/eud-data-grid-13-902.png" alt='Hide survey navigation buttons' width="1544" height="902">

## Preview the Data Grid

Switch to the **Preview** tab to test the configuration. When the form opens, the **Overdue** preset is applied. Users can then page through the records, change the sort order, combine quick filters, and apply or adjust filter presets in the **All Filters** dialog.

<video src="images/eud-data-grid-preview.mp4" autoplay muted playsinline loop style="width: 100%"></video>

The survey JSON schema used in this guide is available below. Copy and paste it into the **JSON Editor** tab in Survey Creator.

<details>
  <summary>Survey JSON schema</summary>

```json
{
  "title": "Accounts Payable Review",
  "description": "Vendor invoices due in December 2026 · Payment run #AP-2026-48",
  "pages": [
    {
      "name": "page1",
      "elements": [
        {
          "type": "filter",
          "name": "invoice-filter",
          "title": "Filter invoices",
          "targetQuestion": "invoices",
          "fields": [
            {
              "name": "invoiceNo"
            },
            {
              "name": "vendor"
            },
            {
              "name": "dueDate"
            },
            {
              "name": "amount"
            },
            {
              "name": "status"
            },
            {
              "name": "costCenter",
              "showInQuickFilters": false
            },
            {
              "name": "invoiceDate",
              "showInQuickFilters": false
            },
            {
              "name": "matched"
            },
            {
              "name": "flags"
            },
            {
              "name": "notes",
              "showInQuickFilters": false
            }
          ],
          "presets": [
            {
              "name": "approved-500",
              "title": "Approved, $500+",
              "expression": "{status} = 'approved' and {amount} >= 500"
            },
            {
              "name": "overdue",
              "title": "Overdue",
              "expression": "{dueDate} < today() and {status} != 'paid'"
            }
          ],
          "defaultPreset": "overdue",
          "searchFields": [
            "vendor",
            "invoiceNo"
          ],
          "searchPlaceholder": "Search by Vendor and Invoice number only."
        },
        {
          "type": "matrixdynamic",
          "name": "invoices",
          "title": "Open invoices",
          "description": "Expand a row to see the GL coding, cost center, payment terms, and matching details.",
          "defaultValue": [
            {
              "invoiceNo": "INV-30418",
              "vendor": "Northwind Office Supply",
              "dueDate": "2026-12-04",
              "amount": 1284.5,
              "status": "approved",
              "glAccount": "6100",
              "costCenter": "CC-200",
              "terms": "2-10-net30",
              "poNumber": "PO-7731",
              "invoiceDate": "2026-11-04",
              "matched": true,
              "flags": [
                "discount"
              ],
              "notes": "2% discount window closed on Nov 14. Pay the full amount."
            },
            {
              "invoiceNo": "CS-2026-1187",
              "vendor": "Contoso Cloud Services",
              "dueDate": "2026-12-01",
              "amount": 8400,
              "status": "paid",
              "glAccount": "6200",
              "costCenter": "CC-400",
              "terms": "net30",
              "poNumber": "PO-7650",
              "invoiceDate": "2026-11-01",
              "matched": true,
              "flags": [
                "recurring"
              ],
              "notes": "Monthly subscription, 120 seats."
            },
            {
              "invoiceNo": "FB-55902",
              "vendor": "Fabrikam Consulting",
              "dueDate": "2026-12-15",
              "amount": 22750,
              "status": "pending",
              "glAccount": "6300",
              "costCenter": "CC-100",
              "terms": "net45",
              "poNumber": "PO-7702",
              "invoiceDate": "2026-10-31",
              "matched": true,
              "flags": [
                "1099"
              ],
              "notes": "Audit readiness engagement, phase 2. Awaiting CFO approval."
            },
            {
              "invoiceNo": "TS-0098",
              "vendor": "Tailspin Print Studio",
              "dueDate": "2026-12-10",
              "amount": 3960,
              "status": "onhold",
              "glAccount": "6500",
              "costCenter": "CC-300",
              "terms": "net30",
              "poNumber": "PO-7744",
              "invoiceDate": "2026-11-10",
              "matched": false,
              "flags": [
                "partial"
              ],
              "notes": "Only 3 of 5 banner sets delivered. Hold until the rest arrive."
            },
            {
              "invoiceNo": "LW-11203",
              "vendor": "Litware Hardware GmbH",
              "dueDate": "2026-12-20",
              "amount": 46380,
              "status": "pending",
              "glAccount": "1500",
              "costCenter": "CC-400",
              "terms": "net30",
              "poNumber": "PO-7718",
              "invoiceDate": "2026-11-20",
              "matched": true,
              "flags": [
                "fx"
              ],
              "notes": "Billed in EUR (42,500). Converted at the Nov 20 rate. Capitalize as equipment."
            },
            {
              "invoiceNo": "CPL-77120",
              "vendor": "City Power & Light",
              "dueDate": "2026-12-08",
              "amount": 5612.37,
              "status": "approved",
              "glAccount": "6400",
              "costCenter": "CC-200",
              "terms": "net15",
              "poNumber": "",
              "invoiceDate": "2026-11-23",
              "matched": true,
              "flags": [
                "recurring"
              ],
              "notes": "Utility bill, no PO required."
            },
            {
              "invoiceNo": "INV-30418-A",
              "vendor": "Northwind Office Supply",
              "dueDate": "2026-12-04",
              "amount": 1284.5,
              "status": "onhold",
              "glAccount": "6100",
              "costCenter": "CC-200",
              "terms": "2-10-net30",
              "poNumber": "PO-7731",
              "invoiceDate": "2026-11-06",
              "matched": false,
              "flags": [
                "duplicate"
              ],
              "notes": "Same amount and PO as INV-30418. Confirm with the vendor before paying."
            },
            {
              "invoiceNo": "AW-4471",
              "vendor": "Adventure Works Design",
              "dueDate": "2026-12-18",
              "amount": 7200,
              "status": "approved",
              "glAccount": "6500",
              "costCenter": "CC-300",
              "terms": "net30",
              "poNumber": "PO-7759",
              "invoiceDate": "2026-11-18",
              "matched": true,
              "flags": [
                "1099"
              ],
              "notes": "Q1 campaign creative, freelance studio."
            },
            {
              "invoiceNo": "WW-20931",
              "vendor": "Wide World Logistics",
              "dueDate": "2026-12-22",
              "amount": 2875.4,
              "status": "pending",
              "glAccount": "6400",
              "costCenter": "CC-200",
              "terms": "net30",
              "poNumber": "PO-7763",
              "invoiceDate": "2026-11-22",
              "matched": true,
              "flags": [
                "fx",
                "recurring"
              ],
              "notes": "Billed in CAD. Monthly warehouse storage."
            },
            {
              "invoiceNo": "PM-8815",
              "vendor": "Proseware Legal LLP",
              "dueDate": "2026-12-29",
              "amount": 12400,
              "status": "pending",
              "glAccount": "6300",
              "costCenter": "CC-100",
              "terms": "net45",
              "poNumber": "",
              "invoiceDate": "2026-11-14",
              "matched": false,
              "flags": [
                "1099"
              ],
              "notes": "Contract review. Missing PO. Request a retroactive PO from Legal."
            },
            {
              "invoiceNo": "BY-5520",
              "vendor": "Blue Yonder Software",
              "dueDate": "2026-12-12",
              "amount": 15600,
              "status": "approved",
              "glAccount": "6200",
              "costCenter": "CC-400",
              "terms": "2-10-net30",
              "poNumber": "PO-7725",
              "invoiceDate": "2026-11-12",
              "matched": true,
              "flags": [
                "discount",
                "recurring"
              ],
              "notes": "Annual license renewal."
            },
            {
              "invoiceNo": "NW-30502",
              "vendor": "Northwind Office Supply",
              "dueDate": "2026-12-26",
              "amount": 642.15,
              "status": "pending",
              "glAccount": "6100",
              "costCenter": "CC-300",
              "terms": "2-10-net30",
              "poNumber": "PO-7771",
              "invoiceDate": "2026-11-26",
              "matched": true,
              "flags": [
                "discount"
              ],
              "notes": "Trade show giveaways."
            }
          ],
          "readOnly": true,
          "readOnlyMode": "view",
          "alternateRows": true,
          "columns": [
            {
              "name": "invoiceNo",
              "title": "Invoice #",
              "cellType": "text"
            },
            {
              "name": "vendor",
              "title": "Vendor",
              "cellType": "text"
            },
            {
              "name": "dueDate",
              "title": "Due date",
              "cellType": "text",
              "inputType": "date"
            },
            {
              "name": "amount",
              "title": "Amount (USD)",
              "cellType": "text",
              "inputType": "number",
              "min": 0,
              "step": 0.01
            },
            {
              "name": "status",
              "title": "Status",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": "pending",
                  "text": "Pending approval"
                },
                {
                  "value": "approved",
                  "text": "Approved"
                },
                {
                  "value": "onhold",
                  "text": "On hold"
                },
                {
                  "value": "paid",
                  "text": "Paid"
                }
              ]
            }
          ],
          "detailElements": [
            {
              "type": "dropdown",
              "name": "glAccount",
              "title": "GL account",
              "choices": [
                {
                  "value": "6100",
                  "text": "6100 · Office supplies"
                },
                {
                  "value": "6200",
                  "text": "6200 · Software & subscriptions"
                },
                {
                  "value": "6300",
                  "text": "6300 · Professional services"
                },
                {
                  "value": "6400",
                  "text": "6400 · Facilities & utilities"
                },
                {
                  "value": "6500",
                  "text": "6500 · Marketing"
                },
                {
                  "value": "1500",
                  "text": "1500 · Equipment (capitalized)"
                }
              ]
            },
            {
              "type": "dropdown",
              "name": "costCenter",
              "startWithNewLine": false,
              "title": "Cost center",
              "choices": [
                {
                  "value": "CC-100",
                  "text": "CC-100 · Finance"
                },
                {
                  "value": "CC-200",
                  "text": "CC-200 · Operations"
                },
                {
                  "value": "CC-300",
                  "text": "CC-300 · Sales & Marketing"
                },
                {
                  "value": "CC-400",
                  "text": "CC-400 · IT"
                }
              ]
            },
            {
              "type": "dropdown",
              "name": "terms",
              "startWithNewLine": false,
              "title": "Payment terms",
              "choices": [
                {
                  "value": "net15",
                  "text": "Net 15"
                },
                {
                  "value": "net30",
                  "text": "Net 30"
                },
                {
                  "value": "net45",
                  "text": "Net 45"
                },
                {
                  "value": "2-10-net30",
                  "text": "2/10 Net 30"
                }
              ]
            },
            {
              "type": "text",
              "name": "poNumber",
              "title": "PO number"
            },
            {
              "type": "text",
              "name": "invoiceDate",
              "startWithNewLine": false,
              "title": "Invoice date",
              "inputType": "date"
            },
            {
              "type": "boolean",
              "name": "matched",
              "startWithNewLine": false,
              "title": "3-way match passed"
            },
            {
              "type": "tagbox",
              "name": "flags",
              "title": "Flags",
              "choices": [
                {
                  "value": "discount",
                  "text": "Early-payment discount"
                },
                {
                  "value": "recurring",
                  "text": "Recurring"
                },
                {
                  "value": "1099",
                  "text": "1099-reportable"
                },
                {
                  "value": "fx",
                  "text": "Foreign currency"
                },
                {
                  "value": "partial",
                  "text": "Partial delivery"
                },
                {
                  "value": "duplicate",
                  "text": "Possible duplicate"
                }
              ]
            },
            {
              "type": "comment",
              "name": "notes",
              "title": "Reviewer notes",
              "rows": 2
            }
          ],
          "detailPanelMode": "underRowSingle",
          "pageSize": 5,
          "sortCriteria": [
            {
              "field": "amount",
              "direction": "desc"
            }
          ],
          "allowSort": true,
          "maxSortLevel": 2,
          "showSortBar": "always",
          "allowAddRows": false,
          "allowRemoveRows": false,
          "rowCount": 12,
          "addRowText": "Add invoice"
        }
      ]
    }
  ],
  "showNavigationButtons": false,
  "widthMode": "static",
  "width": "1180px"
}
```

</details>

## See Also

- [Expression Syntax](/survey-creator/documentation/end-user-guide/expression-syntax)
- [How to Pipe Selected Choices to a Dynamic Matrix](/survey-creator/documentation/end-user-guide/pipe-selected-choices-to-dynamic-matrix)
- [Loop and Merge](/survey-creator/documentation/end-user-guide/loop-and-merge-multi-select-dropdown-and-dynamic-matrix)
