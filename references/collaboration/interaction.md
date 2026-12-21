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

Use ordinary conversation for open experience, explanation and feedback. Use the host's structured question tool ([host capabilities](../hosts.md)) when its structured choices help resolve a decision or missing information under the host tool's contract. Invite feedback on something developed enough to understand.

## Prepare the consequential question

Recover prior answers and accepted decisions. Inspect facts available in the supplied material, derive what follows from established conditions, and develop supported content. Identify what remains to learn or decide, why it matters and who can supply it. This preparation makes the user's contribution focused and useful.

For a question about reality, help the user report what actually happens. For future behavior, develop comparable mechanisms and explain a recommendation. When a decisive fact is still missing, show the conditional situations and how they change the choice.

Combine independent questions when they are easy to answer together. Separate them when an answer changes the meaning or relevance of the next question. Let the work determine the number of rounds.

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

Identify what the response supplies: a reported fact, correction, preference, new candidate, accepted choice or authorization. Apply the resolved part and preserve its status. Keep a proposed mechanism open for comparison until accepted when the choice belongs to the user.

Follow the consequential dependencies. A fact can change the working frame and candidate value; a choice can change permissions, state transitions, history, interfaces, consumer behavior and acceptance scenarios. Update the relevant content, retire the resolved question, and preserve compatible decisions and the original result owed.

For example, an initial proposal permits edits while approval is pending. The user clarifies that a submitted application stays immutable and corrections are submitted afterward. Preserve the submitted version, relate corrections to it, and identify the version acted on by the reviewer. Inspect whether an existing revision mechanism supplies this behavior, then carry the finding into the design.

If the user chooses that an outgoing supervisor retains read access while the incoming supervisor controls edits, apply it to current grants, page actions and server checks. Walk through a page opened before handover and submitted afterward: the submit-time authority determines whether the change is accepted. Preserve original attribution separately from current editing authority.

For an incomplete answer, use what it resolves and identify the remaining dependency and its effect. Develop or investigate the affected part, asking a further question when an unresolved user-owned choice becomes necessary. Settle ordinary implementation choices through existing authority and evidence.

## Keep collaboration moving

Offer interpretations the user can correct, connect suggestions to mechanisms, and explain disagreements through consequences or evidence. Develop worthwhile suggestions before judging their fit. Answer inserted explanations in context, then resume the broader deliverable.

After an answer, continue with the work it enables. Share the material change when that helps the user follow the reasoning. Finish at the requested depth once the remaining questions no longer affect that use.
