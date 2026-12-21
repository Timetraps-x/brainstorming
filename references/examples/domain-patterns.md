# Domain distinctions and the structures that preserve them

Use these short examples when vocabulary is driving a proposed table, service or status. Investigate the behavior behind the terms and develop a representation suited to the business and existing system.

| Terms to distinguish | Relationship worth examining | What could justify separation | Existing behavior that may already preserve the distinction |
|---|---|---|---|
| Identity, role, assignment, grant | Who someone is and what they may do in a context | Different authority, scope, expiry or attribution guarantees | Existing identity and scoped authorization express the behavior |
| Default, resolved value, snapshot, cache | Rule source, value used at a time and derived copy | Independent temporal meaning or consumer guarantee | Recalculation preserves every obligation attached to the derived value |
| Entity status, command, attempt, audit event | Durable condition, action and record of occurrence | Different valid actions, retry identity or historical meaning | An audit event records an occurrence while the existing state continues to define the same valid actions |
| Application, revision, review round | Ongoing business object, immutable material and its review | Corrections and reviews must remain attributable to a specific version | Existing version history captures the distinction |
| Capability, component, integration | Behavior supplied and its physical implementation | Independent ownership or guarantees require a boundary | A targeted change to an existing path provides the needed behavior |
| Accepted request, executed action, observed result | Instruction intake and external completion | Delays and failures create different obligations | The operation is local and its outcome is atomic and observable |

## Use a proposed boundary against a concrete change

Suppose a design introduces separate services for "installer", "temporary installer" and "replacement installer". Establish which responsibilities, control and access lifetimes change across these situations. If an existing individual-identity and assignment-grant mechanism can express those differences, develop its behavior and compare it with structures that provide an independently needed boundary.

When a historical agreement and editable current default contain the same fields, trace their writers, effective times and consumers. Preserve each source's authority as the default changes.

Inspect existing behavior and consumer expectations when choosing the representation. Explain the guarantee a separation protects, the coupling it removes, and the coordination it introduces. Compare credible structures by the requirements they preserve and the implementation, coordination and maintenance work they introduce. Prefer the least work that meets those requirements.

## Develop the local mapping

Map each proposed distinction to business situations and repository behavior, recording supporting evidence and open questions. Update the mapping as findings establish or change it. Extend an existing mechanism when its guarantees fit, and develop the missing behavior when a targeted change or further structure is needed.
