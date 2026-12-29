# Stage 1: Board

**Done when** in-app feedback is on for the Board, you hold its publishable key, and you know which entry points the Board allows.

Report each step with `wizard.report`, `stage: "board"` (`../references/report.md`). The first call starts the run; send `kit` with it, then call `wizard.show` and give the Client the run's link.

## 1. Where the Board stands

Call `board.status` with `repo`. It answers one status, `next`, the one URL to act on, and `private`, which decides Support in step 3.

| Status | Do |
|---|---|
| `not-found` | The signed-in account cannot set up this repo. Check `owner/repo` and that the Client signed in with an account that has write access. Stop. |
| `unclaimed` | Call `board.claim`. It acts as the Client; if it answers a URL, report `waiting` and give the Client that URL. |
| `needs-plan` | Report `waiting` and give the Client `next`, the pricing page. Carry on when they say they have chosen a Plan. |
| `needs-app` | Report `waiting` and give the Client `next`, the GitHub App install page. Carry on when they say it is installed. |
| `unpublished`, `published` | Go to step 2. |

Call `board.status` again after each wait to confirm it moved. When it answers `monorepoNote`, follow it.

An unpublished Board is enough for the wizard: do not publish it to finish. What an End User can do on one is in `../references/kits.md`, "On an unpublished Board". Tell the Client in one line if theirs is unpublished.

## 2. Turn in-app feedback on

Call `board.inApp` with `repo`. The Client already said yes by starting the wizard.

| Answer | Do |
|---|---|
| `key` | Keep it. Do not write it anywhere yet: it goes into the Client's files only on their yes, in the Check stage. The same Board answers the same key every time, so you can call again if you lose it. |
| `needsInstall` with `installUrl` | Report `waiting`: "Install the Gitback App", with `ask: { kind: "install", installUrl }`. Give the Client `installUrl` in the chat too and say it is the one thing they must do. When they answer `installed`, call `board.inApp` again; on `later`, stop and say the wizard picks up from here when they run it again. On a personal repo only its owner can install the App; on an org repo an org admin installs or approves it. |
| `plan-required` with `pricingUrl` | Report `waiting`. Give the Client `pricingUrl`. When they say they have chosen a Plan, call again. |
| any other error | Report `failed` with the error and call once more. If it fails again, give the Client the Dashboard link below and carry on with Placement; you will need the key before the end of Check. |

Without the MCP server, or when it keeps failing, the Client turns in-app feedback on and copies the key here: `https://gitback.us/b/<owner>/<repo>/dashboard?modal=settings&section=in-app`.

## 3. Which entry points the Board allows

- **Feedback & Bugs** on every Board: feedback, a bug report and a feature request.
- **Support** only on a private repo's Board. Leave it out on a public repo, without asking. On a private repo, Support also needs the Support switch on: it is under Sections on the Board's Dashboard, or `board.configure` with `support` on. Ask the Client before you turn it on, since it shows a Support Module.

Report `done` with the entry points in `log`. Then read `placement.md`.
