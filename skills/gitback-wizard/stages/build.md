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

Copy the kit's folders into the Client's app as `../references/kits.md` says, leaving out the tests, test helpers and the fake client. For the Expo and web kits, copy `packages/core/src` into the kit's folder as `gitback-core/`, leave out `*.test.ts`, and rewrite each `@gitback/core` import in the kit to a relative path to that folder's `index.ts`, with the extension, as the kit writes its own imports (`./gitback-core/index.ts`). The kit's README points `@gitback/core` at the copy with an alias instead; relative imports keep the TypeScript, bundler and test configs untouched.

Keep the kit's `THIRD_PARTY_NOTICES.md` where the kit has one.

## 3. Make it theirs

- Swap the kit's buttons, dialogs, sheets and fields for the Client's own components found in Placement. The web kit imports shadcn `dialog`, `button`, `input` and `textarea` and `cn` from `@/lib/utils`: point those at the Client's own. Add a shadcn component only when the app already uses shadcn and lacks that one.
- Take colours, radius and font from the app's theme, through the kit's theme where it has one.
- Delete the kit parts the picks do not use, with their exports in the kit's `index.ts`: modals or one screen, Support on a public repo (web: `support-dialog.tsx` and the `SupportDialog` export), shake when the Client did not pick it.

## 4. Wire the entry points

Put each entry point where the Client picked. Wire the key through the app's environment, with the variable name from `../references/kits.md`, but do not write the key's value yet: Check asks first. Pass the app's version and OS to bug reports where the kit takes them; the web `FeedbackDialog` requires both. Take the version from where the app already keeps one (`package.json` `version`, a build constant, the native app's version); if it has none, ask the Client what to show rather than invent one. On the web, the OS is `navigator.userAgentData?.platform` where the browser has it, else `navigator.platform`.

## 5. Packages

Add the packages from the kit's row in `../references/kits.md` with the app's package manager, at the versions the kit uses. If you cannot run the install, list the command for the Client.

## 6. Record the kit's commit

Write `gitback-kit.json` in the kit's folder in the Client's app, with the commit from step 1:

```json
{ "kit": "<web|expo|swiftui>", "commit": "<commit>" }
```

A later run compares it with the kits' newest commit to see what changed. It sits with the kit, so the wizard touches no dependency or config file of the app for it.

## 7. Content Security Policy

If the app sets a Content Security Policy (a `<meta http-equiv="Content-Security-Policy">`, a header in its server, host or framework config), add the Gitback API origin to `connect-src`: `https://gitback.us`, or the origin of the `baseUrl` the app passes. Screenshots go to the same origin, so nothing else is needed.

Report `done` with the files changed in `log`. Then read `check.md`.
