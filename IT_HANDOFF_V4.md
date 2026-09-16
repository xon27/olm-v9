# OLM Website Final for IT — v4

This supersedes v1-v3.

## Included in v4
- Japan wording: **Shipbuilding & Skilled Trades**, including welders, shipyard workers, and industrial/ship painters.
- DMW license prominently shown: **DMW-803-LB-07202026-R**, valid until **August 26, 2032**; current public DMW listing status checked September 11, 2026: **Cleared**.
- Homepage DMW verification block with official government links.
- The “DMW-Licensed and Trusted Agency” feature itself links to the official DMW licensed-agency listing and says “Verify Us”.
- Official DMW Approved Job Orders link.
- DMW credential block on About page and sitewide footer.
- Required privacy-consent checkbox added to both Contact and Job Application forms.
- Added a Privacy Notice page (`#/privacy`) and linked the consent text to it.
- Phone placeholders changed to `09XX XXX XXXX`.

## Before production
1. Recheck OLM's DMW license/status immediately before deployment.
2. Have OLM's DPO/legal/compliance adviser review the Privacy Notice and consent language against actual company practices and the official privacy policy.
3. Review the existing application file-upload workflow. The source currently uses an external file-hosting service for resumes; IT should assess whether this is acceptable under OLM's privacy/security requirements or replace it with an approved storage/form solution.
4. Restore production environment variables/credentials from the existing deployment; secrets are not intentionally added to this handoff.
5. Test forms, links, responsive layout, and production build in staging before going live.

## Official verification destinations
Licensed Recruitment Agencies: https://utility.dmw.gov.ph/public/sendingorg/certifiedsendingorganizationposting.aspx
Approved Job Orders: https://dmw.gov.ph/inquiry/approved-job-orders
