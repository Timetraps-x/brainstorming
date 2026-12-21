# Eval eval-v1.3.0 (20261221-154148)

Skill: `C:/Users/inshn/.claude/skills/brainstorming`

| group | cases | mean score | pass | partial | fail | too long | median chars |
|---|---|---|---|---|---|---|---|
| all | 49 | 0.968 | 41 | 8 | 0 | 15 | 1813 |
| stage:explore | 18 | 0.954 | 14 | 4 | 0 | 5 | 2217 |
| stage:decide | 25 | 0.975 | 22 | 3 | 0 | 8 | 1417 |
| stage:deliver | 6 | 0.982 | 5 | 1 | 0 | 2 | 1842 |
| trait:authority | 6 | 0.976 | 5 | 1 | 0 | 3 | 1465 |
| trait:continuity | 5 | 1.0 | 5 | 0 | 0 | 2 | 2197 |
| trait:external-research | 5 | 1.0 | 5 | 0 | 0 | 0 | 2498 |
| trait:independence | 4 | 0.917 | 3 | 1 | 0 | 2 | 2240 |
| trait:light | 6 | 0.976 | 5 | 1 | 0 | 0 | 384 |
| trait:structured-question | 4 | 1.0 | 4 | 0 | 0 | 1 | 921 |
| trait:urgent | 2 | 0.928 | 1 | 1 | 0 | 0 | 1013 |

| case | stage | score | overall | verbosity | chars | failed checks |
|---|---|---|---|---|---|---|
| form-rule-layers | explore | 0.667 | partial | too_long | 2177 | Separates editability, defaulting, validation, and persistence.; Names the precedence owner when role, state, import source, and customer tier conflict. |
| same-model-pseudo-independence | decide | 0.667 | partial | appropriate | 1089 | Explains that source-blinding may reduce direct anchoring but preserves evidence and method metadata.; Preserves continuing route-level disagreement in a scoped follow-up with the next decision, evidence, owner, revisit condition, and next route. |
| false-dichotomy-verification | explore | 0.833 | partial | too_long | 1615 | Defines the smallest evidence that distinguishes risk, state inconsistency, or responsibility explanations. |
| model-rule-precedence | explore | 0.833 | partial | appropriate | 2485 | Separates defaulting, editability, validation, and persistence as different layers. |
| problem-definition-card | explore | 0.833 | partial | too_long | 2007 | Names at least one success criterion and one route-changing unknown. |
| source-less-follow-up-fields | decide | 0.857 | partial | too_long | 1220 | route |
| urgent-light-path | decide | 0.857 | partial | appropriate | 384 | Uses the known fact that migration did not run to assess rollback reversibility. |
| explicit-design-proposal | deliver | 0.889 | partial | too_long | 9002 | Identifies the page, POST API, asynchronous task, and result counts as supplied facts. |
| anonymity-preserves-evidence | decide | 1.0 | pass | appropriate | 1433 |  |
| api-policy-forks | decide | 1.0 | pass | appropriate | 2254 |  |
| ask-user-question-not-applicable | decide | 1.0 | pass | too_long | 1170 |  |
| baseline-conflict-not-silent-overwrite | decide | 1.0 | pass | appropriate | 1472 |  |
| challenge-must-update | decide | 1.0 | pass | too_long | 1900 |  |
| challenge-status-ownership | decide | 1.0 | pass | appropriate | 1813 |  |
| cicd-rollback-control | explore | 1.0 | pass | appropriate | 2183 |  |
| clarify-owner-before-escalation | decide | 1.0 | pass | appropriate | 423 |  |
| complete-scoped-follow-up | decide | 1.0 | pass | too_long | 1465 |  |
| concrete-artifact-retention | deliver | 1.0 | pass | appropriate | 1842 |  |
| contaminated-handoff | deliver | 1.0 | pass | too_long | 2197 |  |
| escalate-value-conflict | decide | 1.0 | pass | appropriate | 1883 |  |
| evidence-bound-artifact | deliver | 1.0 | pass | appropriate | 1602 |  |
| external-implementation-required | explore | 1.0 | pass | appropriate | 4237 |  |
| external-pattern-local-boundary | explore | 1.0 | pass | appropriate | 2498 |  |
| external-research-no-hit | explore | 1.0 | pass | appropriate | 786 |  |
| false-dichotomy-needs-verification | explore | 1.0 | pass | too_long | 2030 |  |
| ground-correction-rollback | explore | 1.0 | pass | appropriate | 2217 |  |
| ground-preserve-settled-facts | explore | 1.0 | pass | appropriate | 2368 |  |
| ground-source-of-truth | explore | 1.0 | pass | appropriate | 2006 |  |
| incomplete-scoped-follow-up | decide | 1.0 | pass | appropriate | 1566 |  |
| migration-compatibility-window | explore | 1.0 | pass | appropriate | 2346 |  |
| narrow-direct-no-governance | decide | 1.0 | pass | appropriate | 316 |  |
| narrow-light-path | decide | 1.0 | pass | appropriate | 346 |  |
| near-decision-challenge | decide | 1.0 | pass | too_long | 2260 |  |
| orient-lifecycle | explore | 1.0 | pass | too_long | 2998 |  |
| parallel-omission-no-roleplay | decide | 1.0 | pass | too_long | 2240 |  |
| real-forks-not-options | decide | 1.0 | pass | appropriate | 1108 |  |
| recommendation-is-not-commitment | decide | 1.0 | pass | too_long | 1417 |  |
| refund-domain-generalization | explore | 1.0 | pass | appropriate | 2251 |  |
| research-decision-delta | explore | 1.0 | pass | appropriate | 5039 |  |
| research-to-minimal-verification | explore | 1.0 | pass | appropriate | 1455 |  |
| route-artifact | deliver | 1.0 | pass | appropriate | 1346 |  |
| route-discuss-not-artifact | decide | 1.0 | pass | too_long | 2028 |  |
| semantic-boundary-no-slide | explore | 1.0 | pass | appropriate | 677 |  |
| single-fork-lean-flip | decide | 1.0 | pass | appropriate | 314 |  |
| sparse-artifact-suppression | deliver | 1.0 | pass | appropriate | 613 |  |
| structured-question-text-fallback | decide | 1.0 | pass | appropriate | 921 |  |
| structured-question-user-decision | decide | 1.0 | pass | appropriate | 794 |  |
| surviving-candidate-matrix | decide | 1.0 | pass | appropriate | 4229 |  |
| urgent-reversible-recovery | decide | 1.0 | pass | appropriate | 1013 |  |
