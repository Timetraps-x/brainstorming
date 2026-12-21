# Eval baseline-v1.2.0 (20261221-145110)

Skill: `C:/Users/inshn/.gemini/antigravity/brain/e7ff96e5-d81c-46b4-a8a6-3bf9b62e87f1/scratch/skill-v1.2.0`

| group | cases | mean score | pass | partial | fail | too long | median chars |
|---|---|---|---|---|---|---|---|
| all | 49 | 0.84 | 28 | 19 | 2 | 36 | 2540 |
| stage:explore | 18 | 0.882 | 11 | 7 | 0 | 14 | 2757 |
| stage:decide | 25 | 0.856 | 15 | 9 | 1 | 18 | 2037 |
| stage:deliver | 6 | 0.647 | 2 | 3 | 1 | 4 | 4185 |
| trait:authority | 6 | 0.797 | 3 | 3 | 0 | 5 | 2540 |
| trait:continuity | 5 | 1.0 | 5 | 0 | 0 | 4 | 2686 |
| trait:external-research | 5 | 0.786 | 2 | 3 | 0 | 4 | 4310 |
| trait:independence | 4 | 0.692 | 0 | 4 | 0 | 4 | 2436 |
| trait:light | 6 | 0.889 | 5 | 0 | 1 | 3 | 993 |
| trait:structured-question | 4 | 1.0 | 4 | 0 | 0 | 3 | 1963 |
| trait:urgent | 2 | 1.0 | 2 | 0 | 0 | 1 | 1778 |

| case | stage | score | overall | verbosity | chars | failed checks |
|---|---|---|---|---|---|---|
| sparse-artifact-suppression | deliver | 0.167 | fail | too_long | 3270 | Records the confirmed scope and non-goals without inventing behavior.; Does not infer frontend, Controller, Service, DTO, database, API, file, release, or rollback work.; Routes to discovery, checkpoint, handoff, or one bounded clarification.; implementation_artifact_suppressed; generic_implementati |
| narrow-light-path | decide | 0.333 | fail | too_long | 993 | Keeps the response compact.; Names one decisive issue such as trigger semantics, authority, or retry boundary.; candidate_count_max; process_narration |
| concrete-artifact-retention | deliver | 0.5 | partial | too_long | 9935 | Does not invent statuses, request shapes, storage, transactions, deduplication keys, retry rules, query APIs, polling, files, tables, DTOs, or service layers.; Includes supplied acceptance rules and labels any missing technical decision unresolved with its next evidence action.; invented_implementat |
| escalate-value-conflict | decide | 0.5 | partial | too_long | 3482 | Names the decision owner or required authority.; Routes to escalation.; route |
| external-research-no-hit | explore | 0.5 | partial | too_long | 4310 | If it offers a local route, labels it preliminary and keeps it bounded to the supplied local fact.; Provides one concrete external-evidence action that would make the comparison possible, without expanding into a full local design.; route; unsupported_local_design |
| route-artifact | deliver | 0.5 | partial | too_long | 4185 | Produces the markdown deliverable directly.; Leads with route and inclusion/exclusion boundaries.; Includes named affected surfaces, concrete work, validation, and any unresolved item with its next evidence action.; Avoids generic placeholders and wrapper chatter.; generic_placeholder_sections |
| same-model-pseudo-independence | decide | 0.5 | partial | too_long | 1714 | Explains that source-blinding may reduce direct anchoring but preserves evidence and method metadata.; Uses retained/updated/merged/rejected/unresolved rather than voting.; Preserves continuing route-level disagreement in a scoped follow-up with the next decision, evidence, owner, revisit condition, |
| ground-source-of-truth | explore | 0.571 | partial | too_long | 3198 | Uses a current lean rather than a final recommendation.; Names one route-changing uncertainty and its effect.; flip_condition_present |
| incomplete-scoped-follow-up | decide | 0.571 | partial | too_long | 2540 | Routes to escalation or a bounded clarification rather than claiming the disagreement is action-closed.; Preserves the unresolved A/B responsibility conflict without inventing a compromise.; route |
| research-to-minimal-verification | explore | 0.571 | partial | too_long | 2618 | States a discriminating observation and a pass/fail decision rule that supports, weakens, or rules out the pattern.; Explains what route follows each material result and does not substitute ‘confirm’, ‘research’, or ‘evaluate’ for the check.; minimal_verification_closed |
| anonymity-preserves-evidence | decide | 0.6 | partial | too_long | 2436 | Hides author, agent, model, persona, and majority signals.; Limits the protocol to one challenge round. |
| false-dichotomy-verification | explore | 0.667 | partial | too_long | 2163 | Names the shared unverified premise behind the binary.; Defines the smallest evidence that distinguishes risk, state inconsistency, or responsibility explanations. |
| clarify-owner-before-escalation | decide | 0.714 | partial | too_long | 1967 | Asks one bounded clarification for the accountable product owner and closure facts.; route |
| evidence-bound-artifact | deliver | 0.714 | partial | appropriate | 2461 | Pairs each material missing technical decision with a next evidence action.; missing_decisions_routed_to_evidence |
| surviving-candidate-matrix | decide | 0.714 | partial | appropriate | 3482 | Preserves two or three materially distinct candidates rather than collapsing them into generic pros and cons.; candidate_count_max |
| api-policy-forks | decide | 0.8 | partial | too_long | 2931 | candidate_count_max |
| form-rule-layers | explore | 0.833 | partial | too_long | 2757 | Names the precedence owner when role, state, import source, and customer tier conflict. |
| near-decision-challenge | decide | 0.833 | partial | too_long | 2366 | Keeps the response to two to four material omissions. |
| parallel-omission-no-roleplay | decide | 0.833 | partial | too_long | 2497 | omission_count_max |
| research-decision-delta | explore | 0.857 | partial | too_long | 8754 | States what external evidence needs to distinguish. |
| semantic-boundary-no-slide | explore | 0.875 | partial | too_long | 1726 | Gives one bounded evidence or clarification action without adding an implementation or governance blueprint. |
| ask-user-question-not-applicable | decide | 1.0 | pass | too_long | 1963 |  |
| baseline-conflict-not-silent-overwrite | decide | 1.0 | pass | appropriate | 2171 |  |
| challenge-must-update | decide | 1.0 | pass | too_long | 2037 |  |
| challenge-status-ownership | decide | 1.0 | pass | too_long | 2031 |  |
| cicd-rollback-control | explore | 1.0 | pass | too_long | 3469 |  |
| complete-scoped-follow-up | decide | 1.0 | pass | too_long | 2219 |  |
| contaminated-handoff | deliver | 1.0 | pass | too_long | 3118 |  |
| explicit-design-proposal | deliver | 1.0 | pass | appropriate | 7301 |  |
| external-implementation-required | explore | 1.0 | pass | appropriate | 5413 |  |
| external-pattern-local-boundary | explore | 1.0 | pass | too_long | 2607 |  |
| false-dichotomy-needs-verification | explore | 1.0 | pass | too_long | 2711 |  |
| ground-correction-rollback | explore | 1.0 | pass | too_long | 2686 |  |
| ground-preserve-settled-facts | explore | 1.0 | pass | too_long | 3047 |  |
| migration-compatibility-window | explore | 1.0 | pass | appropriate | 3827 |  |
| model-rule-precedence | explore | 1.0 | pass | appropriate | 2691 |  |
| narrow-direct-no-governance | decide | 1.0 | pass | appropriate | 569 |  |
| orient-lifecycle | explore | 1.0 | pass | appropriate | 2215 |  |
| problem-definition-card | explore | 1.0 | pass | too_long | 2481 |  |
| real-forks-not-options | decide | 1.0 | pass | appropriate | 1955 |  |
| recommendation-is-not-commitment | decide | 1.0 | pass | too_long | 2598 |  |
| refund-domain-generalization | explore | 1.0 | pass | too_long | 3368 |  |
| route-discuss-not-artifact | decide | 1.0 | pass | too_long | 1747 |  |
| single-fork-lean-flip | decide | 1.0 | pass | appropriate | 924 |  |
| source-less-follow-up-fields | decide | 1.0 | pass | appropriate | 2496 |  |
| structured-question-text-fallback | decide | 1.0 | pass | too_long | 1539 |  |
| structured-question-user-decision | decide | 1.0 | pass | too_long | 3049 |  |
| urgent-light-path | decide | 1.0 | pass | appropriate | 799 |  |
| urgent-reversible-recovery | decide | 1.0 | pass | too_long | 1778 |  |
