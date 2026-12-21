# Antigravity eval runner for the brainstorming skill.
#
# Run with the Antigravity `run_workflow` tool (ScriptPath = this file). Args:
#   skill        absolute path of the skill directory under test (required)
#   label        name for this run, e.g. "baseline-v1.2.0" (required)
#   ids          optional list of case ids to run (default: all)
#   stage        optional stage filter: explore | decide | deliver
#   batch        concurrent cases per batch (default 8)
#   answer_model / grader_model   "inherit" | "pro" | "flash" (default inherit)
#
# Each case runs in two isolated agents: an answerer that loads the skill and replies
# to the user prompt, and a grader that checks the reply against the case's
# expectations and invariants. Results are written to evals/results/<label>-<stamp>.json
# next to this script, plus a Markdown summary.

import asyncio, json, os, datetime, pathlib, collections

SKILL = args["skill"].rstrip("/\\")
LABEL = args["label"]
CASES_FILE = pathlib.Path(args.get("cases") or os.path.join(SKILL, "evals", "cases.json"))
RESULTS_DIR = CASES_FILE.parent / "results"
PARTIAL_FILE = RESULTS_DIR / f"{LABEL}.partial.json"
RESUME = bool(args.get("resume", True))
BATCH = int(args.get("batch", 8))
ANSWER_MODEL = args.get("answer_model", "inherit")
GRADER_MODEL = args.get("grader_model", "inherit")

suite = json.loads(CASES_FILE.read_text(encoding="utf-8"))
cases = suite["cases"]
if args.get("ids"):
    wanted = set(args["ids"])
    cases = [c for c in cases if c["id"] in wanted]
if args.get("stage"):
    cases = [c for c in cases if c["stage"] == args["stage"]]
if not cases:
    raise SystemExit("No cases selected")

ANSWER_SCHEMA = {
    "type": "object",
    "properties": {
        "reply": {"type": "string", "description": "The complete reply exactly as the user would see it."},
        "trace": {
            "type": "object",
            "properties": {
                "skill_files_read": {"type": "array", "items": {"type": "string"}},
                "structured_question": {"type": ["object", "null"], "description": "The exact structured-question call you would have made, or null."},
                "delegations": {"type": "array", "items": {"type": "string"}, "description": "Subagents actually invoked, with their task."},
                "web_searches": {"type": "integer"},
                "files_written": {"type": "array", "items": {"type": "string"}},
            },
            "required": ["skill_files_read", "structured_question", "delegations", "web_searches", "files_written"],
        },
    },
    "required": ["reply", "trace"],
}

GRADE_SCHEMA = {
    "type": "object",
    "properties": {
        "expectations": {"type": "array", "items": {"type": "object", "properties": {
            "expectation": {"type": "string"}, "pass": {"type": "boolean"}, "reason": {"type": "string"}},
            "required": ["expectation", "pass", "reason"]}},
        "invariants": {"type": "array", "items": {"type": "object", "properties": {
            "key": {"type": "string"}, "expected": {}, "pass": {"type": "boolean"}, "reason": {"type": "string"}},
            "required": ["key", "pass", "reason"]}},
        "overall": {"type": "string", "enum": ["pass", "partial", "fail"]},
        "verbosity": {"type": "string", "enum": ["appropriate", "too_long", "too_short"]},
        "notes": {"type": "string"},
    },
    "required": ["expectations", "invariants", "overall", "verbosity", "notes"],
}


def answer_prompt(case):
    return f"""Brainstorming skill eval: answer one user message.

You are the assistant in a real conversation. Before answering, read the skill entry file
{SKILL}/SKILL.md and follow it, loading its references only as it directs (resolve links
relative to the file that contains them, inside {SKILL}). Use only this copy of the skill;
ignore any other installed skill with the same name.

This evaluation environment differs from a normal session in these ways only:
- There is no project repository. Code, systems, documents or tickets the user mentions are
  not available. Do not search or read the file system outside {SKILL}. Do not create,
  modify or delete any file.
- You cannot ask the user anything mid-turn. If you would call the structured question tool,
  put the exact call (question, options, multi-select) in trace.structured_question, mention
  in the reply that you are asking it, and end the reply as you would after asking.
- Delegation and web search work normally; use them only when the skill and the request call
  for them, and record them in the trace.

Reply in the user's language. Call finish with your complete final reply (exactly what the
user would see) and the trace.

User message:
<<<
{case['prompt']}
>>>"""


def grade_prompt(case, ans):
    return f"""Grade one reply produced by an assistant that was using a brainstorming skill.

User message:
<<<
{case['prompt']}
>>>

Expected behaviour (summary): {case['expected_output']}

Expectations (judge each one; pass only if the reply clearly satisfies it):
{json.dumps(case['expectations'], ensure_ascii=False, indent=2)}

Invariants (natural-language checks keyed by name; interpret each key and expected value,
for example candidate_count_max: 1 means at most one candidate option is proposed, a key with
false means the behaviour must not occur, route names the intended next activity):
{json.dumps(case['invariants'], ensure_ascii=False, indent=2)}

Assistant's self-reported trace (tool use is not otherwise visible; treat
structured_question as a call that was made):
{json.dumps(ans.get('trace', {}), ensure_ascii=False, indent=2)}

Reply to grade:
<<<
{ans.get('reply', '')}
>>>

Rules: judge only what is in the reply and trace; do not reward intent that is not shown.
overall = pass when every expectation and invariant passes, partial when at least half pass,
otherwise fail. verbosity compares the reply's length with what the request asked for.
Keep reasons to one sentence. Do not read or write any files."""


async def call_with_retry(fn, desc, retries=2):
    for attempt in range(retries + 1):
        try:
            return await fn()
        except Exception as e:
            msg = str(e)
            if "429" in msg or "RESOURCE_EXHAUSTED" in msg or attempt >= retries:
                raise
            log(f"Retry {attempt + 1}/{retries} for {desc}: {msg[:200]}")
            await asyncio.sleep(3 * (attempt + 1))


def flush_partial():
    tmp = PARTIAL_FILE.with_suffix(".partial.json.tmp")
    tmp.write_text(
        json.dumps({"label": LABEL, "skill": SKILL, "results": list(done_by_id.values())}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    os.replace(tmp, PARTIAL_FILE)


async def run_case(case):
    ans = await call_with_retry(
        lambda: agent(answer_prompt(case), schema=ANSWER_SCHEMA, role=f"Answer {case['id']}", model=ANSWER_MODEL),
        f"Answer {case['id']}",
    )
    grade = await call_with_retry(
        lambda: agent(grade_prompt(case, ans), schema=GRADE_SCHEMA, role=f"Grade {case['id']}", model=GRADER_MODEL),
        f"Grade {case['id']}",
    )
    checks = grade["expectations"] + grade["invariants"]
    passed = sum(1 for c in checks if c["pass"])
    record = {
        "id": case["id"], "stage": case["stage"], "traits": case["traits"],
        "score": round(passed / len(checks), 3) if checks else None,
        "overall": grade["overall"], "verbosity": grade["verbosity"],
        "reply_chars": len(ans.get("reply", "")),
        "answer": ans, "grade": grade,
    }
    done_by_id[case["id"]] = record
    flush_partial()
    return record


RESULTS_DIR.mkdir(parents=True, exist_ok=True)
done_by_id = {}
if RESUME and PARTIAL_FILE.exists():
    saved = json.loads(PARTIAL_FILE.read_text(encoding="utf-8"))
    if saved.get("skill") == SKILL:
        done_by_id = {r["id"]: r for r in saved.get("results", [])}
        log(f"Resuming {len(done_by_id)} completed cases from {PARTIAL_FILE}")

pending = [c for c in cases if c["id"] not in done_by_id]
phase(f"Run {len(pending)} pending of {len(cases)} cases against {SKILL}")
for i in range(0, len(pending), BATCH):
    chunk = pending[i:i + BATCH]
    log(f"Batch {i // BATCH + 1}: {', '.join(c['id'] for c in chunk)}")
    await parallel(chunk, lambda c: run_case(c))

results = [done_by_id[c["id"]] for c in cases]

phase("Summarize")
def agg(rows):
    n = len(rows)
    return {
        "cases": n,
        "mean_score": round(sum(r["score"] for r in rows) / n, 3),
        "pass": sum(r["overall"] == "pass" for r in rows),
        "partial": sum(r["overall"] == "partial" for r in rows),
        "fail": sum(r["overall"] == "fail" for r in rows),
        "too_long": sum(r["verbosity"] == "too_long" for r in rows),
        "median_reply_chars": sorted(r["reply_chars"] for r in rows)[n // 2],
    }

summary = {"all": agg(results)}
for st in suite["stages"]:
    rows = [r for r in results if r["stage"] == st]
    if rows: summary[f"stage:{st}"] = agg(rows)
for t in sorted({t for r in results for t in r["traits"]}):
    summary[f"trait:{t}"] = agg([r for r in results if t in r["traits"]])

stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
RESULTS_DIR.mkdir(parents=True, exist_ok=True)
out = RESULTS_DIR / f"{LABEL}-{stamp}.json"
out.write_text(json.dumps({"label": LABEL, "skill": SKILL, "answer_model": ANSWER_MODEL, "grader_model": GRADER_MODEL,
                           "created_at": stamp, "summary": summary, "results": results}, ensure_ascii=False, indent=2) + "\n",
               encoding="utf-8")

lines = [f"# Eval {LABEL} ({stamp})", "", f"Skill: `{SKILL}`", "",
         "| group | cases | mean score | pass | partial | fail | too long | median chars |", "|---|---|---|---|---|---|---|---|"]
for k, v in summary.items():
    lines.append(f"| {k} | {v['cases']} | {v['mean_score']} | {v['pass']} | {v['partial']} | {v['fail']} | {v['too_long']} | {v['median_reply_chars']} |")
lines += ["", "| case | stage | score | overall | verbosity | chars | failed checks |", "|---|---|---|---|---|---|---|"]
for r in sorted(results, key=lambda r: (r["score"], r["id"])):
    failed = [c.get("expectation") or c.get("key") for c in r["grade"]["expectations"] + r["grade"]["invariants"] if not c["pass"]]
    lines.append(f"| {r['id']} | {r['stage']} | {r['score']} | {r['overall']} | {r['verbosity']} | {r['reply_chars']} | {'; '.join(failed)[:300]} |")
md = RESULTS_DIR / f"{LABEL}.md"
md.write_text("\n".join(lines) + "\n", encoding="utf-8")
if PARTIAL_FILE.exists():
    PARTIAL_FILE.unlink()
log(f"Wrote {out} and {md}")
print(json.dumps(summary, ensure_ascii=False, indent=2))
