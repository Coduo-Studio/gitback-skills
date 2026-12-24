# Gitback skills

Agent skills and an MCP server for maintainers who run a [Gitback](https://gitback.us) Board. Each skill fills one part of the Board from your own repository and hands you a pull request to review. Nothing lands on your default branch without you.

| Skill | What it does |
|---|---|
| `gitback-faq` | Drafts FAQ answers from your code, docs, Issues and Discussions into `.gitback/faq/`, opens a PR, and gives you a preview link of the FAQ before you merge. |
| `gitback-changelog` | Sets up GitHub Releases for a repo that has no changelog, or one whose changelog lives in `CHANGELOG.md` or a docs site. Forward only: it never backfills old versions. |
| `gitback-roadmap` | Interviews you briefly, reads your Issues for evidence, proposes Planned, In progress and Complete, and applies the labels only after you approve. Prints an undo command. |
| `gitback-wizard` | Builds in-app feedback, bug reports and Support into your own app: turns in-app feedback on, asks where the buttons go, builds the screens in your code from a Gitback kit, checks them, and asks before it writes your key. Say "gitback wizard". |
| `ask-gitback` | Sets up a Board for a repo that has none yet, and points you to the right skill or MCP tool for what you want on your Board. |

The plugin also connects your agent to Gitback's MCP server at `https://gitback.us/api/mcp`, for reading your Board (feedback, roadmap, changelog, FAQ) and for Client actions.

## Install

**Claude Code**

```bash
claude plugin marketplace add Coduo-Studio/gitback-skills
claude plugin install gitback@gitback
```

**Codex**

```bash
codex plugin marketplace add Coduo-Studio/gitback-skills
codex plugin add gitback@gitback
```

**Cursor, GitHub Copilot, and other agents** ([Agent Skills](https://agentskills.io))

```bash
npx skills add Coduo-Studio/gitback-skills
```

The repository is also an [Agent Plugins](https://agent-plugins.org) 1.0.0 package (`plugin.json`, `skills/`, `mcp.json`) for any client that supports the format.

## Start here

Start a new agent session after installing: the skills and the MCP server load only when a session starts.

Then, in your repository, ask your agent to "set up Gitback". On a repo with no Board yet, `ask-gitback` walks you through claiming one (its "No Board yet" section); on a repo that has one, it names what to run next. Or go straight to "fill the Gitback FAQ for this repo".

## What gets written

Only files Gitback reads, as plain markdown and YAML that keep working without Gitback: `.gitback/faq/*.md` and `.gitback/README.md` for the FAQ, `.github/release.yml` or a release step for the changelog, and `roadmap: …` labels for the roadmap.

## License

MIT
