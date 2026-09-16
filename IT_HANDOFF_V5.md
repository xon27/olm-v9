# OLM Website v5 — IT Handoff

This package supersedes v4.

## Employer-page update
The **For Employers** page is now intentionally broader than domestic-worker recruitment. It presents two equal recruitment tracks:
1. **Skilled & Industrial Manpower** — shipbuilding/shipyard workers, welders, industrial/ship painters, factory workers, and other skilled trades based on actual approved requirements.
2. **Domestic & Household Manpower** — domestic workers, caregivers/caretakers, and applicable household-service categories.

The common recruitment-services section now covers requirement review, sourcing, screening, skills/trade assessment where applicable, employer selection, processing, pre-departure preparation, and deployment coordination.

## Retained from v4
- DMW verification/trust content and license-number presentation.
- Consent checkboxes and Privacy Notice.
- Japan wording: **Shipbuilding & Skilled Trades**.
- Applicant anti-scam / approved-job-order guidance.

## Before deployment
- Test in staging and run `npm install` then `npm run build`.
- Restore production environment variables/configuration from the existing live project; do not replace them with chat/shared credentials.
- Verify all current DMW license/status information immediately before publishing.
- Publish only current vacancies supported by appropriate approved job orders/manpower requirements.
- Have the Privacy Notice/consent language reviewed against OLM's actual data-handling practices.
