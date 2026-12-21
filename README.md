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

- Git
- Node.js 18+ (installer; also used by the optional visual preview)
- Bash for the optional visual preview (Git Bash on Windows)

## Install

Clone anywhere, then run the installer. Cloning straight into the Claude Code skills directory lets Claude Code use the working copy directly.

macOS / Linux / Git Bash:

```bash
git clone https://github.com/Timetraps-x/brainstorming.git ~/.claude/skills/brainstorming
node ~/.claude/skills/brainstorming/scripts/install.mjs
```

Windows PowerShell:

```powershell
git clone https://github.com/Timetraps-x/brainstorming.git "$HOME\.claude\skills\brainstorming"
node "$HOME\.claude\skills\brainstorming\scripts\install.mjs"
```

Only some hosts:

```bash
node scripts/install.mjs --hosts codex,antigravity
```

Preview without changing anything:

```bash
node scripts/install.mjs --dry-run
```

Then start a fresh session in each host and check that `brainstorming` appears once and `brainstorming-contributor` can be invoked.

## Update

```bash
git -C ~/.claude/skills/brainstorming pull
node ~/.claude/skills/brainstorming/scripts/install.mjs
```

Codex and Antigravity read a copy, so rerun the installer after every pull or local edit. `status` shows anything out of date:

```bash
node scripts/install.mjs status
```

## Uninstall

```bash
node scripts/install.mjs uninstall            # all hosts
node scripts/install.mjs uninstall --hosts claude
```

Uninstall removes only files the installer created. The source repository and archives are kept.

## What the installer does

- Copies the skill to each host location that is not the source itself, excluding `.git`, `README.md` and other repository-only files, and writes `.brainstorming-install.json` to mark the copy as managed.
- Generates the contributor subagent in each host's format from the single role source [agents/contributor.md](agents/contributor.md).
- Removes a skill copy bundled inside the Antigravity plugin so Antigravity loads the skill only once.
- Never overwrites a file it did not create. An existing unmanaged skill directory is moved to `~/.agents/skills-archive/<name>-<timestamp>` instead of being deleted.
- Honours `CLAUDE_CONFIG_DIR` and `CODEX_HOME` when set.

## Development

Edit the files in this repository, run `node scripts/install.mjs`, then test in each host. Keep host-specific tool names in `references/hosts.md`; change the contributor in `agents/contributor.md` only. Bump `VERSION` for releases.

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
scripts/install.mjs         installer
scripts/visual/             preview server
```

## 中文快速开始

```powershell
git clone https://github.com/Timetraps-x/brainstorming.git "$HOME\.claude\skills\brainstorming"
node "$HOME\.claude\skills\brainstorming\scripts\install.mjs"           # 安装到全部三个宿主
node "$HOME\.claude\skills\brainstorming\scripts\install.mjs" status    # 查看安装和同步状态
```

更新：`git pull` 后重新执行 `install.mjs`。Codex 和 Antigravity 读取的是复制出去的副本，所以每次拉取或本地修改后都要重新执行一次。

## License

[MIT](LICENSE)
