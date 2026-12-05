import { AngularComponentFactory, CommentQuestionComponent } from "survey-angular-ui";

// Until the expression editor has an Angular renderer, expressionedit is the plain comment textarea
AngularComponentFactory.Instance.registerComponent("expressionedit-question", CommentQuestionComponent);
