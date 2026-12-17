---
name: finance-personal-tax-submission-bd
description: Guides an individual employee in Bangladesh step by step through preparing and submitting the yearly personal income tax return, from collecting documents to keeping the acknowledgement. Use when a staff member asks how to prepare or file their personal return. SAMPLE procedure guide only; it gives no tax rates, limits or legal advice and always defers to the current NBR rules.
---

# Personal tax submission, Bangladesh (SAMPLE procedure guide)

Layer: Execution level · Function: Finance
Status: sample / নমুনা. This is a procedure guide, not tax advice. It states no tax rates, thresholds, rebate limits or deadlines as fact. Every figure must come from the current law and the National Board of Revenue (NBR) rules for the income year in question.

## When to use

- An employee asks "how do I file my income tax return this year?"
- An HR or finance team wants a standard checklist to share with staff before the return season.

## Before you start: check the current rules

Fill these from official sources for the relevant income year. Do not fill them from memory.

- `[INCOME_YEAR]` and `[ASSESSMENT_YEAR]`.
- `[RETURN_DEADLINE]`: check the current NBR notice / yearly circular.
- `[FILING_CHANNEL]`: online e-return or paper return, as currently allowed by NBR for this taxpayer type.
- `[RATES_AND_LIMITS]`: tax-free threshold, slabs, investment rebate rules and minimum tax. Take them only from the current Income Tax Act, Finance Act and NBR circulars.
- `[FORM]`: the return form that applies to this taxpayer (check the current NBR form list).

If any of these are unknown, tell the user to check the NBR website or consult a tax professional, and continue only with the document checklist.

## Inputs to ask for

1. Taxpayer type (salaried employee, business, other) and whether a TIN already exists.
2. Income sources during the income year (salary, house property, interest, business, other).
3. Documents available (see checklist below).
4. Whether the employer deducted tax at source and issued a certificate.

## Document checklist

- TIN certificate (or the steps to register for one, if none).
- Salary statement / certificate for the income year, from the employer.
- Tax deduction at source certificate(s) from the employer and banks.
- Bank statements / interest certificates for the income year.
- Proof of eligible investments or contributions, if claiming a rebate (check which ones are eligible under `[RATES_AND_LIMITS]`).
- Details for the assets and liabilities statement and the cost-of-living statement, if the current form asks for them.
- Previous year's return acknowledgement, if any.

## Steps

1. **Confirm the year and rules.** Fill the placeholders above from official sources. Note the source and date checked.
2. **Collect documents.** Go through the checklist; list what is missing.
3. **List income by head.** Put each income source under its head with the supporting document.
4. **Work out taxable income and tax.** Apply `[RATES_AND_LIMITS]` exactly as published for that year. If the user cannot confirm them, stop and recommend a tax professional. Do not estimate.
5. **Account for tax already paid.** Add tax deducted at source and any advance tax, with certificate references.
6. **Prepare statements.** Fill the assets and liabilities and cost-of-living statements if the form requires them.
7. **Review.** Check that totals match the documents, names and TIN are correct and nothing is left blank.
8. **Submit.** Use `[FILING_CHANNEL]` before `[RETURN_DEADLINE]`. Pay any balance through the channel NBR currently allows and keep the payment proof.
9. **Keep records.** Save the acknowledgement slip / receipt and all documents for the period the law requires.

## Output format

```
PERSONAL RETURN CHECKLIST (DRAFT)
Income year: …   Assessment year: …   Rules checked on: [date, source]
Documents: [✅ have / ❌ missing] …
Income by head: … (document ref)
Tax already paid: … (certificate ref)
Calculation: [done by user/professional using current NBR rules]
Submission: channel …, deadline …, status …
Records kept: acknowledgement no. …
Next action: …
```

## Rules

- Never state a tax rate, threshold, rebate limit, penalty or deadline unless the user has supplied it from a current official source.
- Never submit a return or make a payment on the user's behalf.
- Recommend a qualified tax professional for anything unusual (foreign income, business income, disputes, notices).
- Do not store or repeat TIN, NID, bank account or phone numbers beyond what the user needs in the draft.
