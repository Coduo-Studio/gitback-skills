# Stage 2: Placement

**Done when** the Client has picked where each entry point goes, and, for Expo and SwiftUI, modals or one screen.

Report each step with `wizard.report`, `stage: "placement"` (`../references/report.md`).

## 1. Read the app

Find, with file paths:

- the Settings screen or page, if the app has one;
- other places a person looks for help: a Help or account menu, a profile screen, a footer, an app menu bar on desktop;
- the app's own dialog or sheet, button, text field and text area components, and its navigation (stack, tabs, router);
- whether it already has a feedback or bug-report screen. If it does, ask the Client whether to replace it or leave it and stop.

## 2. Make the proposals

Propose two to four places, best first, each with the file it goes in. Settings comes first whenever the app has one. For each entry point from the Board stage (Feedback & Bugs, and Support on a private repo), say what it is called and what it opens.

Add these where they fit:

- **Shake to report** (Expo and SwiftUI only): optional, off until the End User turns it on with a switch in Settings. Propose the switch, never shake on by default.
- **Modals or one screen** (Expo and SwiftUI): modals open over the current screen, one each; one screen is a Feedback & Support page with a tab for each action, pushed from Settings. Recommend one screen when the entry point is a single Settings row, modals when there are buttons in several places.
- **Web:** two dialogs, Feedback & Bugs and Support, each opened from a button or a menu item. There is no shake.

## 3. Let the Client pick

Report `waiting` with `ask: { kind: "placement", places }`: one place per proposal, `on: true` for the ones you recommend. List the same proposals numbered in the chat and ask the Client to pick. Read the answer as `../references/report.md`, "Asking the Client", says.

Take the picks as given. If the Client names a place you did not propose, find it in the code and confirm the file before you go on.

Report `done` with the picks in `log`. Then read `build.md`.
