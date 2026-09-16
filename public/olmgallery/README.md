# OLM Gallery Photo Folders

The public gallery is intentionally empty in v6. The previous website photos are retained in `public/olmgallery-archive/` but are not displayed.

## Categories
- `categories/employer-principal-visits/`
- `categories/applicant-interviews-screening/`
- `categories/deployments-departures/`
- `categories/orientations-training/`
- `categories/trade-tests-skills-assessment/`
- `categories/job-fairs-recruitment-events/`
- `categories/international-site-visits/`
- `categories/olm-company-activities/`

## Publishing a new photo
1. Copy the optimized image into the correct category folder.
2. Open `src/data/olmGallery.js`.
3. Add one `photo(...)` entry to that category's `photos` array, following the commented example.
4. Use a factual caption. Add date/country only when confirmed.
5. Rebuild/test the site before deployment.

Do not publish applicant/worker images unless OLM has an appropriate lawful basis/consent for website publication. Avoid exposing passports, IDs, application forms, medical information, contact details, or other personal/sensitive data in gallery images.
