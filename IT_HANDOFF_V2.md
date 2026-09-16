# OLM Website Redesign v2 — IT Handoff

This version adds the DMW trust/verification system requested after v1.

## Added
- Homepage DMW verification block directly below the hero
- Separate guidance for job seekers and international employers
- Official DMW agency-list verification button
- Official DMW Approved Job Orders button
- Applicant anti-scam / Apply Safely notice
- About-page Licensed & Regulated verification card
- Sitewide footer DMW license and verification link

## Current DMW details used
- OLM International Job Placement Corp.
- License: DMW-803-LB-07202026-R
- Valid until: August 26, 2032
- Current public DMW listing status checked during preparation: Cleared

Please re-check the DMW listing before production deployment and periodically thereafter, because regulatory status can change.

## Run locally
npm install
npm run dev

## Production build
npm run build

The project intentionally does not include private hosting credentials or environment secrets. Retain/restore the production environment configuration separately.

## v3 content update — Japan
Japan is now presented as **Shipbuilding & Skilled Trades** rather than only **Welder**. The Japan destination copy covers welders, shipyard workers, industrial/ship painters, and other skilled positions based on employer requirements. The sample position cards were expanded accordingly.
