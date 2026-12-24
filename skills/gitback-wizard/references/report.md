# Reporting with `wizard.report`

Every call that reports the run goes through this file, so a change to `wizard.report` is a change here only.

## The call

| Argument | Value |
|---|---|
| `repo` | `owner/repo` |
| `run` | Leave out on the first call of a run. Every later call passes the `run` the first call answered. A call without `run` starts a new run and replaces the last one. |
| `stage` | `board`, `placement`, `build` or `check` |
| `status` | `running`, `waiting`, `failed` or `done` |
| `step` | The step, in the Client's words, at most 120 characters: "Turning in-app feedback on", "Copying the web kit" |
| `log` | Up to 50 lines, each at most 500 characters: what you did, commands and their result, the error on a failure |

`wizard.report` needs the Client signed in, and the caller must be the Board's Client.

## When to call

- `running` when a step starts.
- `waiting` when the step needs the Client: a choice, a browser step, a yes. Say in `step` what you wait for.
- `failed` when a step fails, with the error in `log`. Report `running` again when you retry.
- `done` when the last step of a stage finishes. The Check stage's `done` carries the key line.

## What the Client sees

- Hosts that draw MCP Apps show the run in the chat, from `ui://gitback/wizard`.
- Every Client can follow it at `https://gitback.us/b/<owner>/<repo>/wizard`. Give them that link once, at the first call.

## When the tool is missing or refuses

If the server has no `wizard.report`, or it answers an error, go on without it. Tell the Client once that the progress view is not available, and keep them up to date in the chat instead. Never stop the wizard because a report failed.
