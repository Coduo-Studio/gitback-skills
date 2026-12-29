# The kits

Every kit lives in `Coduo-Studio/gitback-kits` as source to copy. Each kit's README is the full guide; this file is what the wizard needs to pick one and plan the work.

## Pick the kit

Take the first row that fits the app.

| The app | Kit | README |
|---|---|---|
| `expo` in `package.json` dependencies | Expo (`apps/example/src/kit`) | `apps/example/src/kit/README.md` |
| An iOS app in SwiftUI, iOS 17 or later (`.xcodeproj`, XcodeGen `project.yml` or `Package.swift`, with `import SwiftUI`) | SwiftUI (`apps/example-swift/Kit`) | `apps/example-swift/Kit/README.md` |
| React on the web or desktop: `react` and `react-dom`, with Vite, Next.js, Tauri or Electron | Web (`apps/example-web/src/kit`) | `apps/example-web/README.md` |

None fits (a Mac-only SwiftUI app, Flutter, plain JavaScript, Android native): tell the Client which apps the kits cover and stop.

## What each kit needs

| Kit | Copy | Packages to add | Key variable | Shapes |
|---|---|---|---|---|
| Expo | `src/kit` from the kit folder; `packages/core/src` to `src/kit/gitback-core` | `npx expo install expo-application expo-crypto expo-image-manipulator expo-image-picker expo-secure-store expo-sensors react-native-view-shot openapi-fetch` (`expo-sensors` only with shake). Then the `expo-image-picker` plugin in `app.json` and a new native build. | `EXPO_PUBLIC_GITBACK_KEY` in `.env.local`, passed to `GitbackProvider` | four modals, or one Feedback & Support screen |
| SwiftUI | `Kit/Core` and `Kit/Look` always; `Kit/Modals` or `Kit/Screen` | none | `GitbackClient(key:)`, from a constant or a build setting | four modals, or one Feedback & Support screen |
| Web | `src/kit` without `fake-client.ts` and the tests; `packages/core/src` to `src/kit/gitback-core` | `openapi-fetch` (0.17.0), `lucide-react`. Shadcn `dialog`, `button`, `input`, `textarea` and `cn` only if the app has no components of its own for them. | Vite: `VITE_GITBACK_KEY`. Next.js: `NEXT_PUBLIC_GITBACK_KEY`. Others: the app's own way of passing a public value to the browser. | two dialogs: Feedback & Bugs, and Support |

In Tauri, the window's default `dragDropEnabled: true` keeps the HTML5 `drop` event from the webview, so dropping an image on the web kit does nothing; Add image still works. Set `dragDropEnabled: false` on the window, or, if the app already uses Tauri's own drop events, listen for them and hand the dropped file to the dialog.

For the Expo and web kits, `@gitback/core` is the copied `packages/core/src`, not an npm package. The wizard rewrites the kit's `@gitback/core` imports to relative paths, so no config file changes. The copy imports `openapi-fetch` at runtime, so the app must add it even though nothing in the app imports it directly.

`baseUrl` (web, Expo) and `baseURL` (SwiftUI) are only for a server other than `https://gitback.us`.

## On an unpublished Board

A private repo's Board stays unpublished until its Client publishes it. With its key, an app can:

- send feedback, bug reports and feature requests;
- send Support messages, when Support is on.

It cannot, until the Board is published: find matching posts while the End User types a feature request (the kits then show none and still send the request), Vote, or read the roadmap. Those calls answer 403.

A public repo's Board is published as soon as it is claimed.

## What the End User's post becomes

Tell the Client this at the end, in their words:

| Answer | Means |
|---|---|
| `written` | The Gitback App wrote it to the repo and it is on the Board now. The kits show View post. |
| `held` | It waits for the Client to approve it on the Dashboard, because Gitback was unsure about it or it has a link. It shows once approved. The End User's email still gets the reply mails. After 50 held posts the API takes no new ones until the Client approves or deletes some. |
| `dropped` | Spam, or text that tries to instruct whoever reads it. Never written, never shown, and its email is not kept. The web kit asks the End User to reword it. |
| `failed` | Not sent. The kits show one line; the `reason` is for the Client's code: `unauthorized` (a wrong or rotated key), `capped` (a posting limit), `support-off` (Support is off, or the repo is public). |

A Support message answers `sent` with `mailed`. `mailed: false` means the thread is open but the mail with its link did not go out; the web kit says so on its sent screen.

## Content Security Policy

The kits call only the Gitback API, `https://gitback.us/api/v1`, screenshots included. An app with a Content Security Policy must allow `https://gitback.us` in `connect-src`, or the origin of the `baseUrl` it passes. The web kit shows the chosen image from a `blob:` URL, so `img-src` must allow `blob:`.
