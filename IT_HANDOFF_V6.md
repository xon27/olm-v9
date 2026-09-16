# OLM Website Redesign — IT Handoff v6

v6 supersedes v1-v5.

## Gallery change requested by management
The Gallery has been converted from one uncategorized photo wall into an activity-based gallery with these categories:
1. Employer & Principal Visits
2. Applicant Interviews & Screening
3. Deployments & Departures
4. Orientations & Training
5. Trade Tests & Skills Assessment
6. Job Fairs & Recruitment Events
7. International & Site Visits
8. OLM Company Activities

### Temporary photo removal
All old gallery photos have been removed from the PUBLIC DISPLAY but preserved in `public/olmgallery-archive/` for internal review. Do not deploy those archived photos automatically.

The new public folders are under `public/olmgallery/categories/` and are intentionally empty. The website therefore shows the category structure and a clean "photos coming soon" state until approved new photos are added.

### Adding future photos
See `public/olmgallery/README.md`. Add the file to the correct category folder and register it in `src/data/olmGallery.js` with a factual caption and optional verified date/country.

### Privacy
Before publishing photos of applicants/workers, confirm the company's privacy/consent basis for public website use. Do not expose IDs, passports, medical information, application forms, contact details, or other personal/sensitive information.

All prior v5 employer-page, DMW verification, privacy/consent, Japan wording and other redesign changes remain in this package.
