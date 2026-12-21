# Example: rule source, snapshot and consumer

Work through this case using the supplied observations as premises. In the user's repository, establish the corresponding writers, consumers and historical requirements from available evidence.

## Initial material

The user asks: "A project has a billing rule and each work order has the same fields. Should we remove the duplicated fields and always read the project?"

Inspection in the example establishes:

- The project stores the default for new work orders.
- A work order captures the agreed rate when it is issued.
- Invoices and historical exports read the work-order rate.
- The project default may change while older work orders remain open.

Trace each field's authority and effective time: the project fields express the current rule, while the work-order fields preserve the historical agreement. Evaluate duplication against those responsibilities.

## Reframe the decision

The working problem becomes: "Keep new work orders aligned with the current default while preserving the agreement used by existing orders and their consumers. Determine when that agreement becomes fixed and how corrections work."

Investigate when the agreement becomes binding, using existing requirements, repository behavior and established business decisions. Use that boundary to define capture timing and later corrections, carrying unresolved policy as a design dependency.

## Develop mechanisms under the same premise

A stored snapshot on the work order can preserve the resolved rate and relevant provenance. A versioned project rule referenced by the order can also preserve the historical agreement if versions are immutable and retained. Both mechanisms can meet the stated goal, but their consumers and correction behavior differ.

Reading the latest project rate on every invoice makes applicable orders track current policy. Evaluate that mechanism against the intended agreement. Where it changes the established historical contract, explain the policy change and affected consumers, and apply the responsible owner's established decision or identify the decision still needed.

Compare the snapshot and version-reference paths against the actual repository. If the existing snapshot and consumers meet the agreement and correction requirements, retain that path. Develop provenance or correction changes where a concrete requirement remains unmet. Compare rule versioning's additional behavior with the retention, lifecycle and consumer work it introduces.

## Let another writer change the plan

Suppose further inspection finds a nightly sync overwriting open orders with the current project rate. This contradicts the historical-agreement premise even if the invoice reader is correct.

Carry the change through the sync writer and invoice/export consumers, defining which orders still inherit defaults. Recover original agreed values from reliable historical evidence where available, and retain an explicit unknown value or correction dependency where that evidence is missing.

A useful proposed check issues an order under rate R1, changes the project to R2, runs the relevant sync, and confirms that the old order's invoice uses R1 while a new order uses R2. During planning, record the check and expected values as a proposal; after execution, report observed values and execution evidence.

## Apply the relationship locally

Choose the representation from each field's authority, temporal meaning and consumer guarantees. Preserve agreed historical values across policy changes, and let a recalculable cache follow its derivation's lifecycle.
