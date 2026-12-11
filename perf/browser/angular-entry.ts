import "zone.js";
import { createComponent, importProvidersFrom, provideZoneChangeDetection, VERSION } from "@angular/core";
import type { ApplicationRef, ComponentRef } from "@angular/core";
import { createApplication } from "@angular/platform-browser";
import { SurveyCreatorModule, CreatorComponent } from "survey-creator-angular";

// The Angular page of the angular perf suite, bundled by global-setup.ts into perf/results/.cache/angular-app.js with
// the suite's pinned Angular (perf/angular) and the partial-Ivy builds of survey-angular-ui and survey-creator-angular
// linked by Angular's linker. survey-core and survey-creator-core are window.Survey and window.SurveyCreatorCore (the
// UMD builds the page loads). Adapted from survey-library perf/browser/angular-entry.ts. The app boots on page load,
// untimed; render() is the mount that page-helpers.ts times, so revs.ts adds this file to the rev hash of every
// browser id.
const W: any = globalThis;

let appRef: ApplicationRef | undefined;
let creatorRef: ComponentRef<CreatorComponent> | undefined;

const ready: Promise<void> = createApplication({ providers: [provideZoneChangeDetection(), importProvidersFrom(SurveyCreatorModule)] })
  .then((app: ApplicationRef) => { appRef = app; });

// Destroys the <survey-creator> shown and removes its host.
function unmount(): void {
  if (!creatorRef) return;
  const ref = creatorRef;
  creatorRef = undefined;
  if (appRef) appRef.detachView(ref.hostView);
  const host: HTMLElement = ref.location.nativeElement;
  ref.destroy();
  host.remove();
}

// A new <survey-creator> in the root element for every creator, as a template's *ngIf does: a [model] swapped on a
// mounted CreatorComponent breaks after a selection (example/angular-ui test/default.component.ts).
function render(creator: any, root: HTMLElement): void {
  if (!appRef) throw new Error("the Angular app is not ready");
  unmount();
  const host = document.createElement("survey-creator");
  root.appendChild(host);
  creatorRef = createComponent(CreatorComponent, { environmentInjector: appRef.injector, hostElement: host });
  creatorRef.setInput("model", creator);
  appRef.attachView(creatorRef.hostView);
  creatorRef.changeDetectorRef.detectChanges();
}

W.SurveyNgPerf = { ready: ready, version: VERSION.full, render: render, unmount: unmount };
