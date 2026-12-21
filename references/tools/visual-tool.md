# Local visual preview tool

Use this optional tool when a browser preview will help the current question and the host permits a local server. It serves HTML from a session directory and records choices for the agent to read. Use the session to explore and discuss a local prototype; deliver publication or business behavior through the systems and authorization established for those outcomes.

## Contents

- [Files and prerequisites](#files-and-prerequisites)
- [Start a session](#start-a-session)
- [Create and inspect a screen](#create-and-inspect-a-screen)
- [Read feedback](#read-feedback)
- [Stop and retain the work](#stop-and-retain-the-work)
- [Diagnose a failure](#diagnose-a-failure)

## Files and prerequisites

The tool uses Bash, Node.js 18 or later, and a browser that supports WebSocket. It uses Node built-ins and requires no package installation. On Windows, use Git Bash for the shell scripts; Node receives normalized filesystem paths.

- Execute [start-server.sh](../../scripts/visual/start-server.sh) to start a session and [stop-server.sh](../../scripts/visual/stop-server.sh) to stop that session.
- [server.cjs](../../scripts/visual/server.cjs) serves the current screen, watches for changes and records events. The shell scripts invoke it.
- [frame-template.html](../../assets/visual/frame-template.html) wraps content fragments; [helper.js](../../assets/visual/helper.js) supplies reload and choice behavior. Read the frame when its CSS helpers are needed; the server loads these assets into the preview. Invoke the session shell scripts to control the server.

The server locates assets relative to its own file, independent of the working directory. Commands below run from the skill directory; otherwise use the scripts' absolute paths. Keep previews on the default loopback interface. A different bind address changes who can reach the preview and requires a justified, permitted deployment context.

## Start a session

```bash
bash scripts/visual/start-server.sh --project-dir "/absolute/project/path" --foreground
```

The project directory must already exist. The script creates a unique session under `<project>/.brainstorm/tmp/`. Omit `--project-dir` to use the system temporary directory. Both kinds of session preserve files when stopped.

Foreground mode keeps the server attached to the command. Use the host's background-task execution facility so the agent can continue working and the process survives turns. [Host capabilities](../hosts.md) gives the long-running process option for each host. Windows and environments reporting `CODEX_CI` select foreground automatically. Other environments default to detached operation; `--background` explicitly requests it. Select the single mode appropriate to the host and invoke the script with that mode's option.

A successful start returns a JSON line with fields such as:

```json
{
  "type": "server-started",
  "port": 52123,
  "host": "127.0.0.1",
  "pid": 12345,
  "url_host": "127.0.0.1",
  "url": "http://127.0.0.1:52123",
  "session_dir": "/project/.brainstorm/tmp/session-example",
  "screen_dir": "/project/.brainstorm/tmp/session-example/content",
  "state_dir": "/project/.brainstorm/tmp/session-example/state"
}
```

Values above are illustrative. Use the actual returned directories and URL; the OS chooses the port. Retain the connection information in task context. `state/server-info` also stores it and a session shutdown token used by the stop script. Do not expose that token in a page or user-facing report. Detached-mode diagnostics go to `state/server.log`; foreground diagnostics go to the host task output.

## Create and inspect a screen

Write a new semantic filename in the returned `screen_dir`, such as `access-options.html`. The root URL serves the most recently modified HTML file. A new filename distinguishes a changed question or revision in the event record. The server watches HTML changes and asks connected browsers to reload.

Write a fragment when the bundled frame is useful. A document starting with `<!DOCTYPE` or `<html` is served as a full document with the helper injected. Full documents supply their own layout and styles. Use the host's normal file-writing tools.

A minimal fragment with compatible choices:

```html
<h2>Which views need to stay visible?</h2>
<p class="subtitle">Illustrative preview: select any views useful during assignment review.</p>
<div class="options" id="review-views" data-multiselect>
  <button type="button" class="option" data-choice="history"
          aria-pressed="false" onclick="toggleSelect(this)">
    <span class="content"><strong>Change history</strong><br>Keep earlier assignment changes visible while reviewing the current one.</span>
  </button>
  <button type="button" class="option" data-choice="participants"
          aria-pressed="false" onclick="toggleSelect(this)">
    <span class="content"><strong>Participants</strong><br>Show who can act now and when each assignment ends.</span>
  </button>
</div>
```

Remove `data-multiselect` for a mutually exclusive group. Give groups IDs when several independent groups appear on one screen. Use native buttons for keyboard access and `toggleSelect(this)` for selection styling and `aria-pressed` updates. Treat a `data-choice` click as an event; establish selected styling and `aria-pressed` through `toggleSelect(this)` or the full document's explicit selection logic.

The frame provides `.options`, `.option`, `.cards`, `.card`, `.mockup`, `.split`, `.pros-cons`, `.subtitle` and simple mock controls. Place supporting files directly in `screen_dir` and reference them through the supported `/files/<filename>` route.

Open the returned URL through the host's permitted browser tools or provide it to the user. Inspect the relevant rendering and controls, explain the question and label placeholder content. Carry selections into discussion as feedback; persist business data through the application's established write path when requested and authorized.

## Read feedback

Read `<state_dir>/events` when feedback matters. It is a JSON-lines log of `click` and explicit `choice` events. New screens retain earlier events; filter by `screen`, group and time when interpreting the current view.

```json
{"type":"click","choice":"history","group":"review-views","selected":false,"selected_values":["participants"],"screen":"access-options.html","timestamp":1706000101000,"received_at":1706000101002}
```

Use `choice` for the clicked element, `selected_values` for the resulting selected set, and `selected` for that element's membership. Use screen names and timestamps to place feedback in its view and detect stale events. Establish attribution and intended meaning from the interaction context, expressed feedback and the system's actual identity guarantees.

A full document can call `window.brainstorm.choice('value', { detail: 'context' })`; the helper supplies the screen and timestamp. Interpret events with textual feedback and current context as responses to the displayed question. Apply textual qualifications to the relevant choice. If this channel contains no recorded event, use other expressed feedback and continue independent work within existing authorization. Record agreement from an expressed decision.

When the question changes, write a new screen or a simple explanatory waiting view. Carry the decision, rationale and relevant screen or event references in task context so discussion can continue from the established judgment.

## Stop and retain the work

```bash
bash scripts/visual/stop-server.sh "/absolute/path/from/session_dir"
```

The script reads that session's connection record and requests authenticated shutdown. It identifies the matching server through the authenticated session endpoint and preserves the session directory. The server closes browser connections, removes live connection/PID files and writes `state/server-stopped`. Successful output reports `status: stopped` and `files_preserved: true`; an already stopped session reports `not_running`.

The server also expires after about 30 minutes without activity, checked once per minute. Reopen a new session if it stopped; preserve useful content or move an intended deliverable to the location requested by the user. Delete preview files only under the applicable cleanup authorization.

## Diagnose a failure

- Missing Node or a missing option value: fix the environment or invocation; no automatic dependency installation is performed.
- Startup exits or no readiness line: inspect the reported session log or foreground task output. Establish preview availability through the readiness result and relevant browser observation, resolving a reported startup failure first.
- Browser cannot connect: verify the process, actual URL and environment's reachability. Do not silently widen the bind address or bypass tool restrictions.
- No events: verify the WebSocket connection and `data-choice` markup, and check the originating screen. Use textual feedback if interaction is unavailable.
- Stop fails: inspect the session record and process output. The script preserves files and reports the error instead of escalating to force-killing a possibly unrelated process.

When the environment cannot support this tool, continue the investigation, comparison or design through another permitted visual or textual representation, carrying the question, candidate detail and feedback into that medium.
