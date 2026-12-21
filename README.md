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

First time: choose your hosts once with `init`.

```bash
npx github:Timetraps-x/brainstorming init
```

```text
Select the hosts to install brainstorming into:
  [x] 1. Claude Code  (detected: ~/.claude)
  [x] 2. Codex        (detected: ~/.codex)
  [x] 3. Antigravity  (detected: ~/.gemini)
Toggle with numbers (e.g. "1 3"), "a" for all, Enter to confirm, "q" to cancel:
```

`init` saves the choice to `~/.config/brainstorming-skill/config.json` and installs into those hosts. Run `init` again at any time to change the selection; hosts you deselect are cleaned up. Non-interactive: `init --hosts claude,codex` or `init --yes` (accept the detected hosts).

Afterwards `install` (the default command) just installs into the saved hosts:

```bash
npx github:Timetraps-x/brainstorming
```

Without a saved choice, `install` uses every detected host. Start a fresh session in each host and check that `brainstorming` appears once and `brainstorming-contributor` can be invoked.

Other commands:

```bash
npx github:Timetraps-x/brainstorming --hosts codex   # this run only, ignores the saved choice
npx github:Timetraps-x/brainstorming --dry-run       # preview, change nothing
npx github:Timetraps-x/brainstorming status          # saved/detected hosts, what is installed and up to date
npx github:Timetraps-x/brainstorming --help
```

## Update

Run `npx github:Timetraps-x/brainstorming` again; `github:` resolves to the latest commit on `main`. Pin a tag or commit when you need a fixed version:

```bash
npx github:Timetraps-x/brainstorming#v1.2.0
```

## Uninstall

```bash
npx github:Timetraps-x/brainstorming uninstall                  # everything, including the saved choice
npx github:Timetraps-x/brainstorming uninstall --hosts claude   # one host; also removed from the saved choice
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
npx github:Timetraps-x/brainstorming init         # 首次：交互式选择宿主（Claude Code / Codex / Antigravity），保存并安装
npx github:Timetraps-x/brainstorming              # 之后：按保存的选择安装 / 更新
npx github:Timetraps-x/brainstorming status       # 查看已选宿主、安装和同步状态
npx github:Timetraps-x/brainstorming uninstall    # 卸载
```

想换宿主就重新执行 `init`，取消勾选的宿主会被自动清理。需要固定版本时用 `#v1.2.0`。

## License

[MIT](LICENSE)
