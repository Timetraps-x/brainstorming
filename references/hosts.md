# Host capabilities

The skill text names capabilities, not host tools. Identify the host from the tools actually available in this session and use the matching row. When a listed tool is absent, use the fallback; the tool's own schema always takes precedence over the notes below.

## Capability map

| Capability | Claude Code | Codex | Antigravity |
|---|---|---|---|
| Structured question | `AskUserQuestion` | `request_user_input` (when offered, e.g. in Plan mode) | `ask_question` |
| Read-only contributor | `Task`/Agent tool with `subagent_type: "brainstorming-contributor"` | Spawn the custom agent `brainstorming-contributor` through the multi-agent tool | `invoke_subagent` with `TypeName: "brainstorming-contributor"` |
| Contributor fallback | Generic subagent with the role body | Generic subagent with the role body | Built-in `research` subagent with the role body |
| Long-running process | Bash with `run_in_background: true` | Foreground command kept attached by the host | `run_command` with `IsDaemon: true`, `WaitMsBeforeAsync: 500` |
| Contributor definition | `~/.claude/agents/brainstorming-contributor.md` | `~/.codex/agents/brainstorming-contributor.toml` | `~/.gemini/config/plugins/brainstorming/agents/brainstorming-contributor.md` |

Contributor definitions are generated from [the role source](../agents/contributor.md) by `scripts/install.mjs`; edit the role source, then rerun the installer. A file's existence establishes installation only; confirm discovery in a fresh host session.

## Structured question formats

Every host expresses the same content: one precise `question` carrying the shared situation, two to four options that each state recognizable circumstances or proposed behavior with consequences, an optional recommendation on the first option, and multi-select when answers can coexist. Map that content to the host schema:

| Element | Claude Code `AskUserQuestion` | Codex `request_user_input` | Antigravity `ask_question` |
|---|---|---|---|
| Short topic | `header` | Follow the tool schema | Not supported; fold into `question` |
| Option | `{label, description}` | Follow the tool schema; keep a short label and its consequence | Single string `"Label: consequence"` |
| Recommendation | Append ` (Recommended)` to the label | Mark the recommended label | Prefix the first option with `(Recommended) ` |
| Multi-select | `multiSelect: true` | Follow the tool schema | `is_multi_select: true` |
| Custom answer | Added automatically | Follow the tool schema | `Other` added automatically |

Antigravity example of the access-policy choice from [interaction](collaboration/interaction.md):

```json
{
  "questions": [{
    "question": "Technicians use individual identities with installation-scoped grants. When their assignment ends, how should access be withdrawn?",
    "is_multi_select": false,
    "options": [
      "(Recommended) Assignment expiry: Ending the assignment also ends its grant. Supervisors can extend a specific assignment when work continues; historical attribution remains intact.",
      "Explicit revocation: A supervisor revokes each grant separately. This allows work beyond an assignment's recorded end, but access persists until that action is taken."
    ]
  }]
}
```

Claude Code example of the same choice:

```json
{
  "questions": [{
    "header": "Access end",
    "question": "Technicians use individual identities with installation-scoped grants. When their assignment ends, how should access be withdrawn?",
    "multiSelect": false,
    "options": [
      {"label": "Assignment expiry (Recommended)", "description": "Ending the assignment also ends its grant. Supervisors can extend a specific assignment when work continues; historical attribution remains intact."},
      {"label": "Explicit revocation", "description": "A supervisor revokes each grant separately. This allows work beyond an assignment's recorded end, but access persists until that action is taken."}
    ]
  }]
}
```

When no structured question tool is available, ask in ordinary conversation with the same question and short labelled options, and accept free-form answers.

## Paths and environment

- Resolve skill-relative links from the directory containing this skill's `SKILL.md`; the installed location differs by host (`~/.claude/skills/brainstorming` for Claude Code, `~/.agents/skills/brainstorming` for Codex and Antigravity).
- The visual preview needs Bash and Node.js 18+. On Windows use Git Bash. Sessions are created under `<project>/.brainstorm/tmp/` or the system temporary directory.
- Respect each host's sandbox and approval rules; do not widen network binding or bypass a restriction to make the preview reachable.
