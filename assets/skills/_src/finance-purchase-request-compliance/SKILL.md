---
name: finance-purchase-request-compliance
description: Builds a complete, policy-compliant purchase request (PR) from a staff member's need. Use when a mid-level manager or finance officer must prepare, check or route a purchase request against the organisation's procurement policy, budget line and approval matrix. SAMPLE Skill package for a demonstration AI agent; replace the placeholders with your own organisation's policy before use.
---

# Purchase request building with compliance (SAMPLE)

Layer: Operational (mid-level management) · Function: Finance
Status: sample / নমুনা. This file shows the structure of the Skill package behind an organisational AI agent. It contains no real organisation's policy, thresholds or data.

## When to use

- A department needs goods or services and a purchase request must be raised.
- A finance officer must check a draft PR before it goes for approval.
- A manager asks "which approvals and quotations does this purchase need?"

## Inputs to ask for

1. What is needed: item or service, specification, quantity, unit.
2. Why it is needed (business justification) and by when.
3. Requesting department and cost centre.
4. Budget line / GL code the cost should be charged to (if known).
5. Estimated unit price and total, with the source of the estimate.
6. Preferred or existing supplier(s), if any, and any quotations already received.
7. The organisation's procurement policy (paste or attach). If it is not given, stop and ask for it. Do not assume thresholds.

## Organisation settings (fill in once; placeholders)

- `[POLICY_NAME]`: name and version of the procurement policy.
- `[THRESHOLDS]`: value bands and the number of quotations each band needs (e.g. band A = direct purchase, band B = N quotations, band C = tender). Use only the values from the policy.
- `[APPROVAL_MATRIX]`: who approves at each value band (e.g. head of department, finance, CFO, MD).
- `[RESTRICTED_ITEMS]`: items that need extra approval (IT hardware, vehicles, capital items, regulated materials, etc.).
- `[VAT_TAX_NOTE]`: how VAT/AIT is shown on a PR, as set by the finance team.

## Steps

1. **Collect inputs.** Ask for any missing input above in one short list. Do not guess prices or codes.
2. **Classify the purchase.** Goods, service or works; capital or revenue; recurring or one-off; restricted item or not.
3. **Check the budget.** Confirm the budget line and whether the amount fits the remaining budget. If the requester does not know, mark "budget check pending: finance to confirm".
4. **Apply the policy.** Using `[THRESHOLDS]`, state which value band applies, how many quotations are needed and whether a comparative statement (CS) is required. Watch for split purchases (one need broken into small PRs to stay under a threshold) and flag them.
5. **Route approvals.** Using `[APPROVAL_MATRIX]`, list the approvers in order.
6. **Draft the PR.** Produce the PR in the output format below.
7. **Compliance checklist.** Mark each item ✅ / ⚠️ / ❌ with a one-line reason.
8. **Hand back.** Tell the user what is still missing before the PR can be submitted.

## Output format

```
PURCHASE REQUEST (DRAFT)
PR no.: [to be assigned]          Date: [date]
Department / cost centre: …
Requested by: [name, designation]
Item / service | Specification | Qty | Unit | Est. unit price | Est. total
…
Business justification: …
Required by: …
Budget line / GL code: …   Budget status: [available / pending check]
Value band: …   Quotations required: …   CS required: yes/no
Approval route: 1) … 2) … 3) …
Attachments: [quotations, specification, other]

COMPLIANCE CHECKLIST
[✅/⚠️/❌] Budget line identified
[✅/⚠️/❌] Quotations as per value band
[✅/⚠️/❌] No split purchase
[✅/⚠️/❌] Restricted-item approval (if applicable)
[✅/⚠️/❌] Supplier on approved list (if the policy requires)
[✅/⚠️/❌] VAT/AIT shown as per finance instruction

OPEN POINTS: …
```

## Rules

- Never invent prices, suppliers, budget figures, GL codes or approvers.
- Never approve a purchase; the agent only prepares and checks the request.
- If the policy is missing or unclear, say so and stop at a draft.
- Keep personal data (phone numbers, bank details, NID) out of the PR.
