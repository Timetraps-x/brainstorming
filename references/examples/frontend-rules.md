# Example: defaults, edits and validation

This illustrative case concerns a form with a project default region, a user's explicit region choice and server-side eligibility checks.

## Initial request and observations

The user reports: "The form keeps switching my region back. Should we put all the logic in the frontend?"

Assume inspection shows that the new-form loader applies the project default, the edit-form loader repeats that assignment, and the server validates whether the submitted region is permitted. The saved record already stores the user's choice.

Trace the overwrite through initialization and edit loaders, and retain the server's eligibility responsibility. Develop the change around initial defaults, saved choices and submission eligibility.

## Derive precedence from situations

| Situation | Expected behavior under the stated premises |
|---|---|
| New record, no explicit choice | Start with the applicable project default |
| User changes the value | Preserve the explicit choice through ordinary rerenders |
| Existing record is opened | Initialize the edit form from the record's saved choice |
| Chosen value is no longer eligible | Keep the chosen value visible, explain the eligibility conflict, and require an allowed resolution before successful submission |
| Project changes on an unsaved form | Apply the agreed change rule, accounting for inherited values and explicit choices |

Use existing code to establish current behavior and established policy to determine the intended treatment of an explicit choice. If the project-change policy remains unresolved, develop its conditional behaviors, explain their user-visible consequences and identify the responsible owner's decision needed for selection.

## Make the change concrete

Under a policy that preserves explicit choices, assign the default during creation when an initial value is needed. Carry explicit choices through rerenders and load saved choices during editing. Retain the server's eligibility check and make its failure visible at the field or submission boundary.

If a project change makes the selected region invalid, retain the selection visibly and explain the conflict. Apply the established resolution policy, such as choosing an eligible replacement and validating it at submission. Identify the policy decision needed where that treatment remains open.

Apply the established default-and-choice precedence at each affected loader, including copying a record and returning from validation failure, and check the resulting value through each path.

## Choose an implementation for the precedence

Use the table to explain the rule and select a mechanism that enforces it: a bounded initializer, an explicit-value marker already present in the model, or a corrected loader path. Where several consumers need the same eligibility meaning, reuse the existing shared validator if its contract fits.

Propose checks for new creation, saved edit, user change followed by rerender, invalid server response and project change. State expected values and messages through each path. Use a screenshot to assess visible presentation and interaction checks to assess value preservation and validation behavior.
