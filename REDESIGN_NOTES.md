# OLM Website Redesign v1

This version is based on the original React/Vite source supplied by OLM.

## Implemented
- Employer + job seeker positioning on homepage
- Current DMW license number and validity updated from official DMW listing
- New For Employers page
- New How to Apply page
- Employer CTA on homepage
- Shorter Mission / Vision / Values copy
- About page rewritten and unsupported 98% satisfaction metric removed
- Navigation expanded
- Footer updated with DMW license information
- Existing logo, destination imagery, gallery assets, maps, application flow, and React structure preserved

## Before live deployment
- Confirm which destination vacancies have active/approved job orders and remove any inactive vacancy cards.
- Verify all branch contact details and social links.
- Configure/retain the production form service credentials privately. The .env file is intentionally not included in this handoff ZIP.
- Review applicant privacy notice and fee-related wording with the company's compliance officer.

## Build
1. npm install
2. npm run build
3. Upload the generated dist folder using the same deployment method as the current site.

The source project uses React 18 + Vite and HashRouter.
