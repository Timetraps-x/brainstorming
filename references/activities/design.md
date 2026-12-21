# Refine a direction into a usable design

Use for mechanism designs and code-change plans. Carry the chosen direction through its behavior, interacting contracts, change units and acceptance scenarios at the depth earned by the request and evidence.

## Match the design mode to anchors and intent

Choose the deliverable mode before drafting:

- **Scope only, no concrete anchor** (no named behavior, surface, field, state, acceptance rule, API or call chain): stop before drafting an implementation spec. Record confirmed scope and non-goals, name the missing anchor, and route to discovery or one bounded clarification—do **not** infer frontend, Controller, Service, DTO, database, API, release or rollback layers.
- **Anchored capture or handoff** (named pages, APIs, tables or acceptance rules supplied, with no request to invent internal mechanics): emit Markdown directly leading with the route and inclusion/exclusion boundaries. Skip disclaimer preambles and generic `TBD` skeleton sections, do **not** invent statuses, payloads, schemas, transactions, deduplication keys, Outbox/retry rules, query APIs, polling, DTOs or service layers, and pair **each** missing technical decision individually with its own next evidence action.
- **Explicit mechanism design or post-selection plan**: follow the full sections below, distinguishing supplied facts, candidate designs, recommended policies and validation assumptions with a flip condition.

## Develop through concrete use

Follow a concrete use from its trigger to the result the participant needs. Explain how existing behavior and the proposed change produce that result. Choose further situations from actual actors, write paths, timing and downstream use where those conditions could change the mechanism or the choice. Develop interruption, concurrency, retry and completion behavior to resolve those differences at the boundary that owns them. Use [decision boundaries](../methods/decision-boundaries.md) when authority, identity, state or consumer meaning changes the design.

Reuse mechanisms with verified guarantees. Place responsibilities according to independent control, ownership and change requirements, using existing structures where they support the behavior. Resolve ordinary technical choices through existing delegation and evidence. Develop consequential business tradeoffs enough to obtain the necessary user-owned decision.

Iterate on actual content: draft a coherent part, walk through its use, incorporate feedback or discoveries, then update related parts. Carry a small worked situation through the definitions, calculation or rule, resulting action and downstream observation. Give each decision output a stable name and meaning, including its units, time basis, existing commitments and additional changes; use that meaning in instructions, records and acceptance conditions. Recompute the example from the recipient's inputs and check the action they would take, then repair any disagreement. A new capability can simplify the mechanism; a user choice can change authority or history; a scenario can expose a missing transition. Return to the affected investigation or choice and bring the result back into the design. Keep compatible content and continue the result owed.

## Map the mechanism to the system

Trace entries, transformations, writes, storage, readers, jobs and external effects that could change the design. Inspect alternate writers, actual authorization and transaction boundaries, errors and consumer expectations when assessing reuse. Let findings change the proposed mechanism.

For migration or rollout, examine old writers and mixed versions. Separate code dependency order from release order: a consumer may need both representations before a writer changes. Develop compatibility and recovery for the data, messages and external effects involved, assessing each alongside code rollback. Preserve known historical content. Establish event or version identity through stored links or reliable event evidence, carrying missing attribution explicitly until resolved.

## Connect change units

For each material behavior change, connect:

- Verified file or symbol and its responsibility; identify proposed or unavailable mappings.
- Current and intended behavior, including the contract difference.
- Existing guarantees reused and behavior preserved.
- Prerequisites, affected writers and consumers, and required coordination.
- Verification entry, setup, scenario and expected result; distinguish existing checks, proposed checks and checks actually executed.

Use these connected facts to make each unit actionable. Replace vague instructions such as “update the service” or “add tests” with behavior, dependencies and observable expectations. Verify repository locations when access is available; otherwise finish the supported mechanism and identify the mapping work still required. Complete independent units while their separate dependencies are being resolved.

Use the [retry example](../examples/retry-design.md) for uncertain completion, operation identity or provider guarantees, and [premature closure](../examples/premature-closure.md) for carrying a discussion into its promised change plan.

## Carry decisions into the whole result

Propagate each accepted rule into the behavior it controls. When editing authority changes at handover, update page affordances, server enforcement, stale-page submissions, preserved attribution and the corresponding checks together. For each consequential definition, cutoff, threshold or added capability, identify the accepted basis and develop another plausible rule. Work through a situation where their outcomes differ. If both fit the established premises, recover the existing business meaning or present that concrete choice to its owner. Preserve applicable existing behavior while a proposed expansion or restriction is being considered. Apply the resolving fact or answer before finalizing dependent behavior.

In the delivered content, distinguish accepted constraints from the operating policies and parameters you recommend. A shared proposal label can cover a coherent set of recommended rules; make its scope clear through actions, records and checks. Resolve owner-held choices needed for execution, carry optional additions as options, and base the readiness statement on the remaining dependencies.

Represent a runtime distinction where it changes a required action or the meaning of an outcome. Use existing fields, records and operations when they already express that distinction; extend the representation to supply a missing behavior. Resolve the business choices that determine central behavior before presenting that behavior as ready to implement. When essential input is unavailable, deliver the usable portion, explain the affected use and resumption condition, and keep the dependent work marked unfinished. Missing exact code locations can remain mapping work when the behavioral design is otherwise resolved.

## Complete and deliver

Synthesize behavior, evidence, rationale, dependency order, decisive alternatives, verification and remaining work. Remove superseded proposals from the active design while preserving useful deciding reasons. Give the recipient resolved central decisions, a usable starting point and observable success criteria.

Use [result review](result-review.md) to check the actual result against the request and supplied materials, apply substantive corrections, and follow [continuity](../collaboration/continuity.md) to propagate changes and deposit the finished record.
