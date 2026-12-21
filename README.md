# Brainstorming

An engineering and product brainstorming skill for coding agents. It investigates internal evidence and external practice, develops meaningfully different mechanisms, compares them under concrete situations and carries the chosen direction through to the result you asked for: an explanation, a recommendation, a design, a code-change plan or a handoff.

One source, three hosts:

| Host | Skill location | Read-only contributor subagent |
|---|---|---|
| Claude Code | `~/.claude/skills/brainstorming` | `~/.claude/agents/brainstorming-contributor.md` |
| Codex | `~/.agents/skills/brainstorming` | `~/.codex/agents/brainstorming-contributor.toml` |
| Antigravity | `~/.agents/skills/brainstorming` (shared with Codex) | `~/.gemini/config/plugins/brainstorming/agents/brainstorming-contributor.md` |

The skill text names capabilities only; [references/hosts.md](references/hosts.md) maps them to each host's tools (structured questions, subagent delegation, long-running processes).

## Requirements

- Node.js 18+ (provides `npx`; also used by the optional visual preview)
- Bash for the optional visual preview (Git Bash on Windows)

## Install

One command, any OS:

```bash
npx github:Timetraps-x/brainstorming
```

That installs the skill and the contributor subagent into Claude Code, Codex and Antigravity. Then start a fresh session in each host and check that `brainstorming` appears once and `brainstorming-contributor` can be invoked.

Options:

```bash
npx github:Timetraps-x/brainstorming --hosts codex,antigravity   # only some hosts
npx github:Timetraps-x/brainstorming --dry-run                   # preview, change nothing
npx github:Timetraps-x/brainstorming status                      # what is installed and up to date
npx github:Timetraps-x/brainstorming --help
```

## Update

Run the same command again. npx may reuse a cached copy; add `--yes` and clear the cache entry if an update does not appear, or pin a ref:

```bash
npx github:Timetraps-x/brainstorming#main
npx github:Timetraps-x/brainstorming#v1.1.0
```

## Uninstall

```bash
npx github:Timetraps-x/brainstorming uninstall
npx github:Timetraps-x/brainstorming uninstall --hosts claude
```

Uninstall removes only files the installer created. Archives are kept.

## What the installer does

- Copies the skill to each host location, excluding `README.md`, `package.json` and other repository-only files, and writes `.brainstorming-install.json` to mark the copy as managed.
- Generates the contributor subagent in each host's format from the single role source [agents/contributor.md](agents/contributor.md).
- Removes a skill copy bundled inside the Antigravity plugin so Antigravity loads the skill only once.
- Never overwrites a file it did not create. An existing unmanaged skill directory is moved to `~/.agents/skills-archive/<name>-<timestamp>` instead of being deleted. A git clone at a target location is left untouched.
- Honours `CLAUDE_CONFIG_DIR` and `CODEX_HOME` when set.

## Development

Clone the repository and run the installer from the clone:

```bash
git clone https://github.com/Timetraps-x/brainstorming.git ~/.claude/skills/brainstorming
node ~/.claude/skills/brainstorming/scripts/install.mjs
```

A clone inside the Claude Code skills directory is used in place by Claude Code; Codex and Antigravity get a copy, so rerun the installer after each edit (`status` shows drift). Keep host-specific tool names in `references/hosts.md`; change the contributor in `agents/contributor.md` only. Bump `version` in `package.json` and tag `vX.Y.Z` for releases.

```text
SKILL.md                    entry point and routing
references/
  activities/               orientation, research, development, comparison, design, result review
  methods/                  reasoning methods, grounding, decision boundaries, challenge, visual
  collaboration/            interaction, delegation, continuity
  examples/                 worked situations
  tools/visual-tool.md      optional local browser preview
  hosts.md                  per-host capability map
agents/contributor.md       contributor role source (host-neutral)
agents/openai.yaml          Codex UI metadata
assets/                     templates and preview frame
scripts/install.mjs         installer (npx entry point)
scripts/visual/             preview server
package.json                npx/npm metadata (not copied into hosts)
```

## 中文快速开始

```bash
npx github:Timetraps-x/brainstorming              # 一条命令安装到 Claude Code、Codex、Antigravity
npx github:Timetraps-x/brainstorming status       # 查看安装和同步状态
npx github:Timetraps-x/brainstorming uninstall    # 卸载
```

更新：再执行一次安装命令即可（可以用 `#main` 或 `#v1.1.0` 指定版本）。

## License

[MIT](LICENSE)
