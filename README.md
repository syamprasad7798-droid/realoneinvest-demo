# realoneinvest-web

Ground-up rebuild of [realoneinvest.com](https://realoneinvest.com), set up for Claude Code.

| Phase | Prompt | Output |
|---|---|---|
| 1. Research | `prompts/01-research.md` | `research/` (content inventory, audits, competitor study, design direction) |
| 2. Rebuild | `prompts/02-rebuild.md` | the new site |

`CLAUDE.md` holds the project context and rules Claude Code reads every session.

## Claude Code cloud environment
- **Name:** `realoneinvest-rebuild`
- **Network access:** Full for Phase 1 (it has to reach competitor sites), then Trusted for Phase 2
- **Environment variables:** none yet
- **Setup script:** contents of `setup.sh`

## Start
Open a Claude Code session on this repo, switch to plan mode, and paste in `prompts/01-research.md`.
