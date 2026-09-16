# OLM Website v8 — IT Handoff

This package supersedes v1–v7.

## Final business rules
- Public recruitment destinations: Hong Kong, Cyprus, Malaysia, Japan, Taiwan, Greece, Brazil. Chile, Qatar, New Zealand and the future Makati branch are intentionally omitted.
- Cyprus: Main Office handles Domestic Worker recruitment only. Pasay handles Domestic Worker and selected Skilled Worker recruitment. Each vacancy carries its own Handling Office.
- Main Office applicant applications route to olmintl.records@gmail.com.
- Pasay-assigned applicant applications route to olm.biodata@gmail.com.
- Employer/principal/general Contact inquiries route to olm.jpc168@gmail.com.
- Iloilo is a Recruitment & Applicant Assistance Office. It has no assigned job orders; it may assist applicants near Iloilo. Contact: +63 918 939 0929 / olmiloilobranch888@gmail.com.
- Pasay: +63 969 534 9098 / olm.biodata@gmail.com.
- Greece is described as Domestic Helper only.
- Japan remains Shipbuilding & Skilled Trades.
- Historical employer-capability content includes: Engineers (Japan, Malaysia); Welders, Pipe Fitters, Quality Control Personnel (Iran); Nurses and Domestic Helpers (Singapore); Caregivers (Taiwan); Hotel Internship Placements (USA). Italy and New Zealand are processing-only history and are NOT presented as recruitment/placement markets.
- Important Applicant Reminder contains no payment instruction.
- Gallery category structure remains available with photos hidden/empty until approved photos are uploaded.

## Forms / security
The React source carries branch routing metadata. The production email/form provider must be configured and tested by IT; a client-side `_to` field alone is not a secure routing guarantee with every provider. Configure separate endpoints/server-side routing if the provider does not honor dynamic recipients.

Applicant resumes must NOT be uploaded to anonymous public file-hosting services. v8 removes the previous 0x0.st upload logic and submits the file to the configured form/backend service. IT must use a plan/backend that securely supports file attachments and review retention/access controls.

## Before launch
1. Run npm install and npm run build.
2. Test Main Office and Pasay applications end-to-end and confirm delivery to the correct inbox.
3. Test employer/contact inquiries to olm.jpc168@gmail.com.
4. Recheck DMW license/status and official verification links immediately before deployment.
5. Publish only verified current vacancies/job orders.
6. Review Privacy Notice and applicant consent wording with OLM's DPO/compliance lead.
