# Interaction that develops the work

Use this guidance when experience, meaning, candidate feedback or a choice needs clarification. Each interaction should advance the current purpose and change the understanding or result being developed.

## Match interaction to the current purpose

| Purpose | Useful user contribution | Apply it to |
|---|---|---|
| Understand and research | A concrete episode, corrected meaning, intended improvement or overlooked participant | The working problem, factual premises and learning questions |
| Diverge and develop | A situation where an idea helps, an awkward detail, a preference or another possibility | Candidate value, mechanism, adaptation or combination |
| Reason, clarify and compare | A decisive circumstance or rule and its practical consequences | Conditions, behavior and comparison |
| Form a decision | A user-owned tradeoff expressed as a concrete choice | The accepted direction, rationale and scope |
| Refine and deliver | Feedback on actual content or a newly exposed business choice | The affected parts of the result and its acceptance scenarios |

Use ordinary conversation for open experience, explanation and feedback. Call the host's structured question tool ([host capabilities](../hosts.md)) **only when** a user-owned choice or missing user-held closure fact (for example, an established role's owner name, deadline or overdue default action) blocks the current route **and** options can be faithfully bounded into **2–4** mutually distinct choices. Do **not** call it for advice-only prompts, unknown option boundaries (use concise plain text without fake choices), verification or escalation routes, or anchored artifact captures. Invite feedback on something developed enough to understand.

## Prepare the consequential question

Recover prior answers and accepted decisions. Inspect facts available in the supplied material, derive what follows from established conditions, and develop supported content. Identify what remains to learn or decide, why it matters and who can supply it. This preparation makes the user's contribution focused and useful.

For a question about reality, help the user report what actually happens. For future behavior, develop comparable mechanisms and explain a recommendation. When a decisive fact is still missing, show the conditional situations and how they change the choice.

Ask at most **one** high-information question per turn when blocked; do **not** echo the structured option list verbatim in prose or narrate calling the tool. Combine independent sub-questions only when they are trivial to answer together, and separate questions when one answer changes the next.

## Represent facts and choices faithfully

Put the shared situation and precise question in the question text. A short label helps navigation; its explanation carries recognizable circumstances or proposed behavior and consequences. Preserve custom input and support multiple selection when answers can coexist.

The examples below show the content in a host-neutral form. Adapt them to the actual task, then map them to the host tool's schema using [host capabilities](../hosts.md).

### Factual circumstances

```text
Topic: Participants
Question: For a single installation, which situations actually occur when people record work in the system?
Multi-select: yes
Options:
- One recorder: One assigned person records all work for the installation; other participants do not enter the system themselves.
- Several recorders: Several people enter their own work for the same installation, so records can have different acting users.
- People change: A replacement or additional person records work before the installation ends, and earlier records remain relevant.
```

Use the reported circumstances to develop suitable actor and access mechanisms. If only a supervisor records work, revise login assumptions and preserve any separate need to record physical participants. Develop conditional cases for unknown circumstances, then investigate the difference when it becomes decisive.

### Mechanism choice

Assume individual attribution and an existing grant mechanism have been verified, and the user owns the remaining access policy:

```text
Topic: Access end
Question: Technicians use individual identities with installation-scoped grants. When their assignment ends, how should access be withdrawn?
Multi-select: no
Options:
- Assignment expiry (Recommended): Ending the assignment also ends its grant. Supervisors can extend a specific assignment when work continues; historical attribution remains intact.
- Explicit revocation: A supervisor revokes each grant separately. This allows work beyond an assignment's recorded end, but access persists until that action is taken.
```

[Host capabilities](../hosts.md) shows this choice in the Claude Code and Antigravity schemas.

The recommendation follows the stated goal of assignment-bounded access. Reassess it when the goal changes or investigation reveals a different expiry guarantee.

## Apply the contribution before moving on

Identify what the response supplies (reported fact, correction, preference, candidate, accepted choice or authorization), apply it via [continuity](continuity.md), retire the resolved question, and resume the result owed. For example, if a user clarifies that a submitted application stays immutable with corrections submitted afterward, or that an outgoing supervisor keeps read access while the incoming supervisor controls edits, propagate that rule across current grants, page actions, submit-time server checks, history and acceptance checks. Settle ordinary implementation choices through existing authority and evidence.

## Keep collaboration moving

Offer interpretations the user can correct, connect suggestions to mechanisms, and explain disagreements through consequences or evidence. Develop worthwhile suggestions before judging their fit. Answer inserted explanations in context, then resume the broader deliverable.

After an answer, continue with the work it enables. Share the material change when that helps the user follow the reasoning. Finish at the requested depth once the remaining questions no longer affect that use.
