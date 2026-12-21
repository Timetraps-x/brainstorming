# Evals

Regression cases for the brainstorming skill. Not copied into hosts by the installer and not part of the npm package.

| File | Purpose |
|---|---|
| `cases.json` | Test cases: `id`, `stage` (explore / decide / deliver), `traits`, `prompt`, `expected_output`, `expectations`, `invariants` |
| `run_antigravity.py` | Runner for the Antigravity `run_workflow` tool |
| `results/` | One raw JSON (`<label>-<stamp>.json`, gitignored) and one tracked Markdown summary (`<label>.md`) per run |

Cases with `"source": "v2"` were written for the previous skill generation and migrated with host-neutral wording. Invariants are natural-language checks that the grader interprets.

## Run on Antigravity

Ask the agent to run the workflow, or call `run_workflow` with:

```json
{
  "ScriptPath": "<repo>/evals/run_antigravity.py",
  "Args": {
    "skill": "<absolute path of the skill directory under test>",
    "label": "baseline-v1.2.0",
    "cases": "<repo>/evals/cases.json",
    "batch": 8
  }
}
```

Optional args: `ids` (list of case ids), `stage`, `answer_model`, `grader_model`, `resume` (default `true`).

Completed cases are checkpointed immediately to `results/<label>.partial.json` so interrupted runs resume automatically when rerun with the same `label` and `skill`. Raw `.json` outputs (including `.partial.json`) are gitignored; `<label>.md` summaries stay tracked.

Each case uses two isolated agents. The answerer reads the skill under test and replies to the prompt; it cannot ask the user mid-turn, so a structured question is reported in its trace. The grader scores the reply against every expectation and invariant and rates verbosity.

To compare versions, freeze each version into its own directory (for example `git archive <tag> | tar -x -C <dir>`) and run the same cases against each.
