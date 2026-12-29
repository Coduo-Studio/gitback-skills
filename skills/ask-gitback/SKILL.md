---
name: ask-gitback
description: Set up Gitback for a repo, including one with no Board yet, or ask how to get something onto a Gitback Board and what to run next. Hands over to gitback-wizard to add feedback to an app. A router over the Gitback skills and the Gitback MCP server. Use when the user says "set up Gitback", "claim my Gitback Board", "hide a section on my Board", or asks why a Board section is empty.
---

# Ask Gitback

The person asking is a **Client**: a GitHub account with write access to a repo that has, or is about to claim, a [Gitback](https://gitback.us) Board. The Board is built live from that repo, so every answer is a change in the repo or a call to Gitback's MCP server, never data typed into Gitback. Your job is to **route**: name the one skill or tool that fits, say why, and offer to run it.

Before you state what a skill does, or tell the Client a step can be skipped, read that skill's `SKILL.md` (paths below, relative to this skill's folder). The summaries here are for orientation only.

Words the Client will see on the Board: a **Module** is one of the Board's sections (Feedback, Roadmap, Changelog, FAQ, Issues); a **Vote** is a 👍 reaction by a real GitHub account; **Visitors** are everyone who is not a Client.

## Routes

| The Client wants | Route |
|---|---|
| A Board for a repo that has none yet | [No Board yet](#no-board-yet), below |
| To hide or show a Module | The Sections switches on the Board's Dashboard, or `board.configure` |
| Answers on the FAQ, or a refresh after a release | `/gitback-faq` (`../gitback-faq/SKILL.md`) |
| Entries on the changelog | `/gitback-changelog` (`../gitback-changelog/SKILL.md`) |
| Open Issues sorted into roadmap lanes | `/gitback-roadmap` (`../gitback-roadmap/SKILL.md`) |
| Feedback, bug reports or Support inside their own app | `/gitback-wizard` (`../gitback-wizard/SKILL.md`): hand over to it and let it run |
| To read their Board, or move one item, from their agent | the MCP server (below) |

The FAQ, changelog and roadmap skills each end in a pull request or an approved batch the Client reviews. They work on any repo with `git` and `gh`; none of them needs the MCP server. `/gitback-wizard` needs the MCP server and leaves its changes in the working tree for the Client to review.

## No Board yet

Do this first when `board.status` answers `unclaimed` or `not-found`, or `board.get` answers `not-a-board` for a repo the Client owns. The skills fill a Board; none of them creates one.

With the MCP server connected, call `board.status` and follow its `next` URL: `board.claim`, `board.configure` and `board.publish` do the rest as the Client, and each answers with the one URL a person must open when a step needs them (sign-in, a Plan, the GitHub App).

Without it, give the Client these steps. You cannot sign in for them.

1. Sign in with GitHub and claim the Board. Public repo: open `https://gitback.us/b/<owner>/<repo>/claim`. Private repo: open `https://gitback.us/api/auth/signin?tier=client-private&next=/b/<owner>/<repo>/claim`, which asks GitHub for access to private repos. A public repo's Board is published as soon as it is claimed; skip to step 5.
2. Private repo: set the Board up on its Dashboard (`https://gitback.us/b/<owner>/<repo>/dashboard`). It stays unpublished meanwhile.
3. Private repo: choose a Plan. Pro covers one private repo's Board per account; a second needs Ultimate. A public repo's Board is free.
4. Private repo: install the Gitback GitHub App on the repo. On a personal repo only its owner can; on an org repo an org admin installs or approves it. Then publish from the Dashboard.
5. Fill the Board: run the First setup flow below.

## How each Module fills

- **FAQ:** one Markdown file per answer in `.gitback/faq/<slug>.md` on the default branch. A branch shows at `https://gitback.us/b/<owner>/<repo>/faq/preview/<branch>` before merge, under a "Previewing branch" banner.
- **Changelog:** the repo's published GitHub Releases, newest first. A draft never shows; a prerelease does.
- **Roadmap:** open Issues, placed by label: `roadmap: planned`, `roadmap: in progress` or `roadmap: complete`. An open Issue with no lane label is in the Open lane. A closed Issue leaves the Board.
- **Feedback:** the Discussions in the category the Client mapped to Feedback on their Board's Dashboard (`https://gitback.us/b/<owner>/<repo>/dashboard`).
- **Hiding a Module:** Feedback, Roadmap, Changelog, FAQ, Help and Support each have a switch under Sections on the Board's Dashboard, there once the Board is claimed. A switch applies at once; the Client still sees a hidden Module. With the MCP server connected, `board.configure` flips the same switches.

## What is safe to delete in `.gitback/`

- `config.yml`: yes. Gitback no longer reads it; Module switches, the Category Mapping and the Support label are Dashboard settings now.
- A logo at the root of `.gitback/` (`.gitback/<name>.png` or `.svg`): only after checking the Board's Theme settings on the Dashboard, which can still point at it.

## The flows

A **flow** is a path through the routes.

- **First setup:** on a repo with no Board, [No Board yet](#no-board-yet) first. Then `/gitback-faq`, then `/gitback-changelog`, then `/gitback-roadmap`. The FAQ comes first because it fills from the repo with the fewest questions; the roadmap goes last because it asks the Client the most.
- **Weekly upkeep:** `/gitback-roadmap` to move Issues whose state changed. With the MCP server connected, `insights.demand` and `insights.stale` show which feedback to act on first.
- **After a release:** publish the GitHub Release (the changelog fills itself), then `/gitback-roadmap` to move what shipped to Complete, then `/gitback-faq` if the release changed install, config or upgrade steps. With the MCP server, `insights.loop` lists shipped work nobody has told the askers about, and `changelog.markShipped` drafts the comment that tells them.

## The MCP server

One hosted endpoint for every Board: `https://gitback.us/api/mcp` (Streamable HTTP). Every tool takes `repo` as `owner/repo`. The Client's Dashboard shows the endpoint in its "Connect an agent" card. It is served on gitback.us only, never on a Custom Domain. In Claude Code:

```bash
claude mcp add --transport http gitback https://gitback.us/api/mcp
```

Other hosts take the same URL as a remote MCP server. Reads need no sign-in; a tool that writes as the Client makes the host start Gitback's sign-in.

The server answers for a Board only while it is published; an unpublished Board answers `not-a-board`, public repo or private. A private repo's Board works once a Client has claimed it, a Plan covers it, the Gitback GitHub App is installed on the repo and the Client has published it; until then `board.get` answers `not-a-board`. Once it is published, the reads answer without the Issues Module or the Open lane, Insights answer only its Client, and the tools that post, Vote or move an item as the signed-in account, `roadmap.setStatus` and `changelog.markShipped` still answer `not-a-board`.

| Tool | Does | Needs |
|---|---|---|
| `board.get` | Whether the repo is a Board, claimed or not, each Module Visitors see with its count and newest item, and the Category Mapping. Call it first. | nothing |
| `board.status`, `board.claim`, `board.configure`, `board.publish` | Where the caller's Board setup stands and the one URL to act on; claim it; switch Modules and set the Category Mapping; publish it. See [No Board yet](#no-board-yet) | sign-in, write access to the repo |
| `feedback.list`, `feedback.get` | Feedback items with Votes; one item with its comments | nothing |
| `roadmap.list` | Issues by lane, with Votes | nothing |
| `changelog.list` | Releases, each with the roadmap items it closed | nothing |
| `faq.search` | FAQ entries matching a query | nothing |
| `issues.get` | One open Issue | nothing |
| `insights.demand`, `insights.stale`, `insights.loop`, `insights.velocity` | Most-wanted feedback; feedback gone quiet; shipped work nobody was told about; weekly counts | a claimed Board |
| `feedback.draft`, `feedback.vote` | Return a link to the Board with the feedback item or Vote prefilled; the human posts it there | nothing |
| `roadmap.setStatus`, `changelog.markShipped` | Return a link that opens a lane move, or a drafted loop-closing comment, for the Client to confirm on the Board | a claimed Board |
| `roadmap.applyStatus`, `changelog.postLoopComment` | Move an Issue's lane; post the loop-closing comment, as the Client | sign-in, the Board's Client, the Board on Pro or above |
| `feedback.submit`, `feedback.castVote` | Post feedback; Vote, as the signed-in account | sign-in |
| `whoami` | The GitHub login the writing tools act as | nothing |

The four tools that write as the signed-in account are called from forms the host draws inline, in hosts that support MCP Apps. Elsewhere, route to the matching link tool: `feedback.draft` for `feedback.submit`, `feedback.vote` for `feedback.castVote`, `roadmap.setStatus` for `roadmap.applyStatus`, `changelog.markShipped` for `changelog.postLoopComment`. A plan error carries the Board's pricing URL; give it to the Client.

To sort many Issues at once, route to `/gitback-roadmap`, not the MCP server: it proposes every lane from evidence and applies one approved batch with an undo.

## My Module is empty on the Board

Call `board.get` first if the MCP server is connected: it shows which Modules Visitors see. Then match the symptom.

| Symptom | Cause | Fix |
|---|---|---|
| FAQ empty | No `.gitback/faq/*.md` on the default branch | `/gitback-faq` |
| FAQ entry missing | The file fails Gitback's format | Run the checker in `/gitback-faq` and fix each `error` |
| FAQ merged, Board unchanged | The Board caches the FAQ for up to an hour | Wait; check the preview link meanwhile |
| Changelog empty | No Releases, or only drafts | `/gitback-changelog`; publish the draft |
| Changelog misses a new Release | Cached for up to an hour | Wait |
| Roadmap all in Open | No Issue carries a lane label | `/gitback-roadmap` |
| Roadmap missing an Issue | It is closed, or carries the Support label | Reopen it, or remove the Support label |
| Roadmap ignores the Client's labels | Only `roadmap: planned`, `roadmap: in progress` and `roadmap: complete` place an Issue | `/gitback-roadmap` moves Issues onto them |
| Feedback empty, Discussions full | Feedback is mapped to a different category | Pick the category on the Dashboard |
| Feedback lists open Issues | Discussions are off in the repo, or no category is mapped | Turn Discussions on in the repo settings, then map a category on the Dashboard |
| Feedback shows a private repo's Issue titles | On a private repo with Discussions off, Feedback falls back to open Issues, so Visitors see their titles | Before going live, switch Feedback off under Sections on the Dashboard, or turn Discussions on and map a category |
| A Module missing for Visitors only | Its Sections switch is off on the Dashboard, or the Board is unpublished | Turn the switch on, or publish the Board from the Dashboard |
| MCP answers `not-a-board` | No Board yet, the Board is unpublished, or `repo` is misspelled. On a published private repo's Board, only the write and link tools answer it | [No Board yet](#no-board-yet); publish from the Dashboard; check `owner/repo` |
| Insights answer `unclaimed` | Nobody has claimed the Board | [No Board yet](#no-board-yet) |
