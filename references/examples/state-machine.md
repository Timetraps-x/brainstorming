# Example: resubmission identity, revision and review

Work through this illustrative case using its supplied rules as premises. Establish the actual correction, retry and review policy when adapting the mechanism.

## A request with several meanings

The user asks: "After rejection, let the application go back and submit again. Can we reset its status to draft?"

The supplied requirements say that reviewers must retain what they reviewed, applicants may correct rejected material, and a network retry must not create another approval round.

Distinguish the application lifecycle from editing actions, submission attempts, review rounds and audit history. The word "resubmit" could describe:

- Repeating a failed transmission of the same submission.
- Correcting material after rejection and submitting a new version.
- Reopening a previously accepted application under a new business decision.

Develop the identity and history rules for the intended action, then map its observable behavior to the UI command.

## Develop the relevant mechanism

For a corrected submission, consider an editable draft that produces an immutable submitted revision. The review result identifies that revision. A correction produces another revision and, where required, another review round; the rejected material remains inspectable.

A transmission retry refers to the same submission identity and content. Preserve its revision and review state, and distinguish retry from a deliberate new submission at the command boundary.

Inspect existing revision, attachment and audit facilities. Reuse a versioned record where it preserves the required material, attribution and review relationship, choosing further structure from the missing guarantees.

## An answer changes the design

Suppose the user clarifies: "A rejected application can change only its contact details; reviewed technical content must be replaced through a new application."

Revise the draft-correction proposal around this policy. Preserve submitted technical content, identify the contact fields allowed to change and their audit behavior, and retain the relationship to a replacement application where the business requires it. Retire the question about which technical fields can be edited after rejection.

Carry the change through field permissions, correction commands, reviewer inputs and history. Apply established reopening policy to accepted applications, carrying any unresolved policy with the behavior it affects.

## Check concrete transitions

Propose scenarios that distinguish the relevant guarantees: duplicate transport submission, correction after rejection, review of an older revision, concurrent edit during submission, and an attempted technical change after rejection.

For each, identify the record and revision acted on, the valid action, preserved history and observable result. Share a persistent state where the valid behavior and interpretation coincide; separate meanings where different guarantees require different actions or history.
