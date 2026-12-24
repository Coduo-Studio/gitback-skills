# Stage 3: Build

**Done when** the picked entry points are in the Client's code, built from the kit, and the kit's commit is recorded.

Report each step with `wizard.report`, `stage: "build"` (`../references/report.md`). Use the kit's row and section in `../references/kits.md` for paths, packages and wiring.

## 1. Get the kit

Clone the kits at their newest commit into a temporary folder outside the Client's repo, and note the commit. `gh` signs the clone in, so it also works while the kits are private, for an account that can read them:

```bash
gh repo clone Coduo-Studio/gitback-kits "$TMPDIR/gitback-kits" -- --depth 1
git -C "$TMPDIR/gitback-kits" rev-parse HEAD
```

Without `gh`, use `git clone --depth 1 https://github.com/Coduo-Studio/gitback-kits`. If both are refused, the Client cannot read the kits yet. Report `failed` with "Gitback's kits are not public yet" and stop: there is nothing to build from.

Read the kit's README (path in `../references/kits.md`) before you copy. It is the source for how the kit is wired; this file only says what the wizard does with it.

## 2. Copy

Copy the kit's folders into the Client's app as `../references/kits.md` says, leaving out the tests, test helpers and the fake client. For the Expo and web kits, copy `packages/core/src` into the kit's folder as `gitback-core/`, leave out `*.test.ts`, and rewrite each `@gitback/core` import in the kit to a relative path to that folder's `index.ts`, with the extension, as the kit writes its own imports (`./gitback-core/index.ts`). Relative imports keep the TypeScript, bundler and test configs untouched. The web kit's README does the same; the Expo kit's README shows an alias instead, which the wizard does not use.

The kit and core end their own imports in `.ts` (core's `./generated/v1.ts` too), which compiles only with `allowImportingTsExtensions`. If the app's `tsconfig.json` does not set it, drop the endings across the whole copy, core included, rather than change the config.

Keep the kit's `THIRD_PARTY_NOTICES.md` where the kit has one. If the app will test the dialogs with the real client under jsdom, also take the web kit's `Request` stand-in, `JsdomFormRequest` in `jsdom-form-request.ts`: jsdom's `FormData` does not fit Node's `Request`, so a post with an image fails without it.

## 3. Make it theirs

- Swap the kit's buttons, dialogs, sheets and fields for the Client's own components found in Placement. The web kit imports shadcn `dialog`, `button`, `input` and `textarea` and `cn` from `@/lib/utils`: point those at the Client's own. Add a shadcn component only when the app already uses shadcn and lacks that one.
- Take colours, radius and font from the app's theme, through the kit's theme where it has one.
- If the app keeps its text in locale files, move the kit's strings there. They are constants near the top of each kit file (the web kit's types, labels and failure lines), not inline in the markup.
- If the app splits its bundle, load the kit's screens on first open (`React.lazy` on the web), so they cost nothing at start.
- Delete the kit parts the picks do not use, with their exports in the kit's `index.ts`: modals or one screen, Support on a public repo (web: `support-dialog.tsx` and the `SupportDialog` export), shake when the Client did not pick it.

## 4. Wire the entry points

Put each entry point where the Client picked. Wire the key through the app's environment, with the variable name from `../references/kits.md`, but do not write the key's value yet: Check asks first. If the app has accounts, call `identify(userId)` after sign-in and sign out of Gitback in the app's own sign-out: `signOutOfGitback(gitback)` on the web, `signOut()` from `useGitback()` in Expo. Without it, the next person on that device posts as the last one. Pass the app's version and OS to bug reports where the kit takes them; the web `FeedbackDialog` requires both. Take the version from where the app already keeps one (`package.json` `version`, a build constant, the native app's version); if it has none, ask the Client what to show rather than invent one. On the web, the OS is `navigator.userAgentData?.platform` where the browser has it, else `navigator.platform` named for people (`MacIntel` is macOS, `Win32` is Windows); browsers give no reliable OS version, so send the name alone. On desktop, ask the shell: Tauri's OS plugin, or Electron's `process.getSystemVersion()`, which also give the version.

## 5. Packages

Add the packages from the kit's row in `../references/kits.md` with the app's package manager, at the versions the kit uses. Skip any the app already has at a version the kit builds with. If you cannot run the install, list the command for the Client.

## 6. Record the kit's commit

Write `gitback-kit.json` in the kit's folder in the Client's app, with the commit from step 1:

```json
{ "kit": "<web|expo|swiftui>", "commit": "<commit>" }
```

A later run compares it with the kits' newest commit to see what changed. It sits with the kit, so the wizard touches no dependency or config file of the app for it. If the Client, or the ticket the run works from, names another place for the commit, write it there instead, and a later run asks where it is.

## 7. Content Security Policy

If the app sets a Content Security Policy (a `<meta http-equiv="Content-Security-Policy">`, a header in its server, host or framework config), add the Gitback API origin to `connect-src`: `https://gitback.us`, or the origin of the `baseUrl` the app passes. Screenshots go to the same origin. The web kit shows the chosen image from a `blob:` URL, so `img-src` must allow `blob:` too.

Report `done` with the files changed in `log`. Then read `check.md`.
