# Worked design: make retry behavior concrete

Use when uncertain completion, operation identity or provider guarantees make a retry design difficult to map to change units. Use this illustrative fixture to develop change units, and adapt the mechanism after establishing the actual records, worker behavior and provider contract in the user's repository.

Assume inspection has established that `submitDelivery` sends a request, `DeliveryJob` retries timeouts, and the provider deduplicates identical payloads by key within a documented retention window. The current retry creates a new key on every attempt. The fixture already has a durable delivery record and a provider adapter.

The direction "make retries safe" becomes these linked changes:

1. In `submitDelivery`, persist a key and an immutable payload with the delivery record before dispatch. That record identifies one logical operation: retries reuse its key; a deliberate new delivery creates another record and key. Use the existing record's durability and authorization rules.
2. In `DeliveryJob`, reload that key and payload for every attempt. Represent a timeout after dispatch as an uncertain outcome, using the existing status mechanism with a proposed `uncertain` value if needed. A later verified provider acknowledgement moves the record to the existing completed state. Reject a payload mismatch before dispatch and preserve the original operation. When the provider's deduplication window expires, retain the unresolved outcome and route the record to reconciliation before further dispatch.
3. In the verified provider adapter, send the stable key, map acknowledgements to the same delivery, and preserve an ambiguous transport result. Establish the actual key scope, retention and payload-mismatch behavior. Use those guarantees to define the supported retry conditions and effects. Develop reconciliation or manual resolution for outcomes outside them, retaining the unresolved operation identity.
4. Add focused checks at request creation, worker replay and the adapter boundary. Exercise the plan through a fake provider implementing the documented contract or an authorized sandbox, and record checks and observed outcomes.

| Proposed check | Expected provider effect | Expected local result |
|---|---|---|
| Provider accepts, response is lost, then retry occurs within retention | One delivery for the same key and payload | `uncertain` after timeout; completed after a verified acknowledgement |
| Two workers replay the same delivery | One delivery under the assumed provider guarantee | Both attempts refer to the same record and key; completion remains consistent |
| Same key with changed payload | The local worker rejects the mismatch before dispatch | Reject the mismatch and preserve the original operation; a deliberate new delivery requires an explicitly created operation |
| Deliberate new delivery | A separate delivery with a new key | Separate record and independent outcome |
| Retry would exceed the provider's retention window | The next provider effect depends on reconciliation or an accountable decision | Retain the unresolved outcome and reconcile before another dispatch |

During planning, report checks and expected outcomes as proposals; when run, report execution evidence and observed results. Implementation order follows durable operation identity, the adapter contract and worker replay. If old workers still generate new keys, rollout needs a compatibility or cutover decision. During rollback, carry provider-accepted deliveries forward as persisted external effects and reconcile their outcomes through the applicable provider and business procedures.

Apply operation identity, completion tracking and provider-contract analysis where the active workflow needs those guarantees, fitting the mechanism to its existing paths.
