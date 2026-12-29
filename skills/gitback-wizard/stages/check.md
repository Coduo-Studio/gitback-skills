# Stage 4: Check

**Done when** the app builds and passes its own checks, every entry point opens its screen, and the key is in place or the Client has the link to copy it.

Report each step with `wizard.report`, `stage: "check"` (`../references/report.md`).

## 1. The app's own checks

Run what the repo already runs before a merge: its type check, lint, tests and build, from its `package.json` scripts, `Makefile`, CI workflow or the Xcode scheme. Add no new check of your own.

On a failure, report `failed` with the failing lines in `log`, fix it, report `running`, and run that check again. A failure that was there before your change is not yours: say so, and do not fix it.

## 2. Open each entry point

Start the app the way its README says and open every entry point the Client picked. Each must open its screen with its fields. For web, open the page in a browser; for Expo and SwiftUI, a simulator, if this machine has one. If it has none, say which entry points you could not open and why, and ask the Client to open them.

Without a key the screens still open; sending needs the key.

## 3. Write the key, with permission

Report `waiting` with `ask: { kind: "key", file, variable }`, and ask in the chat: "May I write your Gitback publishable key into `<file>`?" Name the file and the variable from `../references/kits.md`. The key is made to ship inside an app; it is not a secret. `write` is Yes, `copy` is No.

- **Yes:** write it there. A dev server reads its environment only when it starts (Vite, Next.js, Expo), so restart it before step 4. If the app keeps its environment in a secrets manager or a host's settings (Infisical, Doppler, Vercel and the like), do not write it: give the variable name and where it goes, and treat it as a No for the rest of this step.
- **No:** tell the Client the variable it goes in. The progress view shows the key with a Copy key button once they answer `copy`; in the chat or without the view, give them this link, where they copy it from the in-app settings: `https://gitback.us/b/<owner>/<repo>/dashboard?modal=settings&section=in-app`

## 4. One real post, if the Client wants it

Offer to send one test post from the app. It is written to the Client's repo like any other post and the wizard cannot delete it, so send it only on their yes. Tell them what its status means (`../references/kits.md`, "What the End User's post becomes"). On an unpublished private Board it can still be sent; matches and Votes are refused there.

## 5. Finish

Report `done` with the key line in `log`:

- the key was written: "Key written to `<file>` as `<variable>`";
- the Client copies it: "Copy your key at https://gitback.us/b/<owner>/<repo>/dashboard?modal=settings&section=in-app into `<variable>`".

Then hand over as `../SKILL.md`, "When you finish", says.
