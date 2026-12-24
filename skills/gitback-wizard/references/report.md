# Reporting with `wizard.report`

Every call that shows or reports the run goes through this file, so a change to the wizard tools is a change here only.

## Show the run

Call `wizard.show` with `repo` once, right after the first `wizard.report` of a run. In a host that draws MCP Apps it puts the progress view in the chat, and the view updates itself on every later report. It answers the page where any Client can follow the run, `https://gitback.us/b/<owner>/<repo>/wizard`: give the Client that link once.

## The call

| Argument | Value |
|---|---|
| `repo` | `owner/repo` |
| `run` | Leave out on the first call of a run. Every later call passes the `run` the first call answered. A call without `run` starts a new run and replaces the last one. |
| `stage` | `board`, `placement`, `build` or `check` |
| `status` | `running`, `waiting`, `failed` or `done` |
| `step` | The step, in the Client's words, at most 120 characters: "Turning in-app feedback on", "Copying the web kit" |
| `summary` | One line, at most 120 characters, for the simple view: what is happening now |
| `progress` | `{ done, total }` steps of this stage, when you know them |
| `log` | Up to 50 lines, each at most 500 characters: what you did, commands and their result, the error on a failure |
| `kit` | `web`, `expo` or `swiftui`, once you have picked the kit. Send it once. |
| `ask` | A question for the Client, with `status: "waiting"`. See below. |

`wizard.report` needs the Client signed in, and the caller must be the Board's Client.

## When to call

- `running` when a step starts.
- `waiting` when the step needs the Client: a choice, a browser step, a yes. Say in `step` what you wait for.
- `failed` when a step fails, with the error in `log`. Report `running` again when you retry.
- `done` when the last step of a stage finishes. The Check stage's `done` carries the key line.

## Asking the Client

Three questions go through `ask`, so the Client can answer in the progress view or on the page:

| `ask` | When | The answer |
|---|---|---|
| `{ kind: "install", installUrl }` | Board stage, `board.inApp` answered `needsInstall` | `{ choice: "installed" }` or `{ choice: "later" }` |
| `{ kind: "placement", places: [{ id, name, detail, on }] }` | Placement stage. `id` is your own short name for the place, `name` what the Client sees, `detail` the file or screen, `on` whether you propose it. At most 12. | `{ picks: [<id>, …] }` |
| `{ kind: "key", file, variable }` | Check stage, before writing the key | `{ choice: "write" }` or `{ choice: "copy" }` |

Ask the same question in the chat too, then end your turn. When the Client next writes, call `wizard.report` again with the same `stage` and `status: "waiting"`, with no `ask` or the same one: either keeps the question and its answer, and the result carries `ask.answer` once they answered in the view. Sending a different `ask` replaces the question, and an answer given to the old one is then refused. An answer in the chat counts just as much. Take whichever came, and if both came and differ, ask which one stands. Once the question is settled, send `ask: null` on your next report; when the answer came in the chat, put it in `log` ("Client answered in the chat: Settings"), since the view cannot know it.

Pass `installUrl` as `board.inApp` gave it: the tool takes only an `https://github.com/` address.

## When a tool is missing or refuses

If the server has no `wizard.report`, or it answers an error, go on without it. Tell the Client once that the progress view is not available, keep them up to date in the chat, and ask every question there. Never stop the wizard because a report failed.
