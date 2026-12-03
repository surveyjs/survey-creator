const json = {
  "title": "Release feedback",
  "description": "A short form you can answer or redesign in place.",
  "pages": [
    {
      "name": "page1",
      "elements": [
        {
          "type": "matrix",
          "name": "question1",
          "columns": [
            {
              "value": "column1",
              "text": "Column 1"
            },
            {
              "value": "column2",
              "text": "Column 2"
            },
            {
              "value": "column3",
              "text": "Column 3"
            }
          ],
          "rows": [
            {
              "value": "row1",
              "text": "Row 1"
            },
            {
              "value": "row2",
              "text": "Row 2"
            }
          ]
        },
        {
          "type": "matrixdropdown",
          "name": "question2",
          "columns": [
            {
              "name": "column1",
              "title": "Column 1"
            },
            {
              "name": "column2",
              "title": "Column 2"
            },
            {
              "name": "column3",
              "title": "Column 3"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rows": [
            {
              "value": "row1",
              "text": "Row 1"
            },
            {
              "value": "row2",
              "text": "Row 2"
            }
          ]
        },
        {
          "type": "matrixdynamic",
          "name": "question3",
          "columns": [
            {
              "name": "column1",
              "title": "Column 1"
            },
            {
              "name": "column2",
              "title": "Column 2"
            },
            {
              "name": "column3",
              "title": "Column 3"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ]
        },
        {
          "type": "paneldynamic",
          "name": "question4",
          "templateElements": [
            {
              "type": "text",
              "name": "question5"
            }
          ]
        },
        {
          "type": "radiogroup",
          "name": "satisfaction",
          "title": "How satisfied are you with the latest release?",
          "choices": [
            "Very satisfied",
            "Satisfied",
            "Neutral",
            "Unsatisfied"
          ]
        },
        {
          "type": "panel",
          "name": "panel1",
          "elements": [
            {
              "type": "text",
              "name": "text1",
              "title": "Enter your text here"
            }
          ]
        },
        {
          "type": "comment",
          "name": "comments",
          "title": "What should we change next?"
        }
      ]
    }
  ]
}

const survey = new Survey.Model(json);
const host = document.getElementById("survey-host");

function currentTheme() {
  const family = document.getElementById("theme-family").value;
  const mode = document.getElementById("theme-mode").value;
  const panels = document.getElementById("theme-panels").value;
  return SurveyTheme[family + mode + panels];
}

function renderSurvey() {
  const theme = currentTheme();
  ReactDOM.render(
    <SurveyCreator.EditableSurvey survey={survey} theme={theme} />,
    host
  );
}

["theme-family", "theme-mode", "theme-panels"].forEach((id) => {
  document.getElementById(id).addEventListener("change", renderSurvey);
});

renderSurvey();
