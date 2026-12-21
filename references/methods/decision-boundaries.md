# Boundaries that change a design

Use these diagnostic dimensions when similar words hide different responsibilities or guarantees. Examine the dimensions that could change the current problem, candidate or decision, and return their findings directly to the ongoing work.

## Authority and representation

Distinguish the source entitled to define a value from defaults, projections, caches and historical snapshots. Ask what can change independently, which writer has authority at a given time, and what consumers assume.

Establish authority through write paths, copy points, precedence and consumer expectations. A project default copied into a job may preserve a historical commitment; a cache on that job may project a current rule. Determine the obligation each copy carries, then define synchronization, overrides, corrections and audit accordingly.

Assign precedence among writers and assess consolidation against the historical meaning consumers need.

## Lifecycle, action and record

Separate an entity's lifecycle from commands performed on it, attempts to carry out those commands, approval rounds and audit entries. Identify which events change what the entity is, which actions may be repeated, and what history must remain attributable.

For example, "resubmit" might mean retrying transmission of the same immutable request, creating a new revision after rejection, or reopening an approved entity. Resolve the intended action, identity and invariants, then define the transition and history that implement that meaning.

Use persistent states for distinctions that affect valid behavior or interpretation. Record an action in history when the continuing requirement is to preserve its occurrence and attribution; add a lifecycle state when subsequent behavior depends on a durable condition the action creates.

## Rule precedence and effective time

Identify defaults, explicit choices, derived values and validation constraints. Determine whether a rule applies when input is created, edited, submitted, approved or later consumed. Verify how the effective value is computed across layers.

Preserve deliberate edits across reloads according to the established ownership and persistence rules, and apply defaults at the defined initialization points. A user choice may override a default while remaining subject to server validation. Historical records may need the applicable rule version or resolved value at the relevant time.

Express an understandable precedence and timing rule, and explicitly identify **who owns conflict precedence** when multiple rule dimensions (such as actor role, lifecycle state, import provenance and customer tier) disagree. Choose the implementation from the evaluation and maintenance requirements, reusing a conditional or shared resolver when it enforces the required precedence.

## Execution and observable completion

Identify what accepting an instruction, executing it and observing its external outcome each establish. Locate transaction boundaries, asynchronous work, retries and acknowledgement points where they matter.

If a timeout occurs after a provider accepted an action, retrying with a new identity can duplicate the effect. Decide what represents the logical operation, how uncertainty is recorded, and which dependency can establish completion. Attribute queue acknowledgement to the guarantee in its contract, and state end-to-end completion or repetition guarantees from the verified operation identity, execution and recovery behavior.

Match idempotency, reconciliation, pending state and bounded manual decisions to the repetition, uncertainty and responsibility requirements of the actual contract, combining them where their obligations interact.

## Consumers and transitions

Trace who relies on the current meaning: UI, APIs, jobs, exports, reports or integrations. Consider alternate writers and mixed versions when a change is deployed over time. An apparently local field change may break a consumer's interpretation even when serialization still works.

Determine which behavior remains, what intentionally changes, and whether any transition needs coordination. Distinguish implementation prerequisites from release order and application rollback from data or external-effect recovery.

## Resolve a boundary through a scenario

Choose a situation in which the meanings lead to different behavior. Trace its actor, input, authority, timing and consumer-visible outcome. Establish which difference can be derived, which needs inspection and which belongs to a business decision. Use [interaction](../collaboration/interaction.md) for a concrete user-owned choice. Read the relevant example for [data and snapshots](../examples/data-model.md), [lifecycle and action](../examples/state-machine.md), or [rules across layers](../examples/frontend-rules.md) when that distinction needs a worked situation.

Apply the result across the affected mechanism and consumers, then replay the situation using the resolved rule. For example, a confirmed handover rule changes current editing authority while preserving historical attribution; a page opened earlier must encounter the same rule when submitted later. Carry the corresponding acceptance scenario into the design.

Return to the comparison or result that needed this boundary. When required input is missing, retain the dependent behavior and resolution path explicitly and continue independent work.
