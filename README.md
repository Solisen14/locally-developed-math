# HDSB Mathematics Learning Hub

An HDSB-branded planning prototype for locally developed mathematics, MAT1L and MAT2L.

The home page offers **Explore MAT1L** and **Explore MAT2L**. Each course has a searchable two-column table of umbrella topics and specific topics. Twelve topic pages connect Grade 7 and Grade 8 foundations with proposed MAT1L and MAT2L learning. Each course/topic view includes a sample prompt, foundation support, teacher look-fors, and a possible solution.

## Curriculum status

This is a planning prototype, not a completed or approved board curriculum resource. The Grade 7/8 cards identify broad foundation connections. MAT1L/MAT2L teaching progressions require expectation-by-expectation review against the HDSB-approved course documents. The original EDU GAINS LDCC document was unavailable during initial preparation; this is recorded in the site's curriculum notes.

Numeracy is a supporting navigation category. Financial literacy connects to money sense. The organizers do not replace the approved course strands, and the twelve topics do not claim complete course coverage. Foundation support may start earlier than Grade 7 where needed.

## Hosting and transfer

The site uses plain HTML, CSS, and JavaScript, with relative asset paths and no build step. GitHub Pages can serve the `main` branch at `/ (root)`. The `.nojekyll` file makes the static files available without Jekyll processing.

To transfer to an approved HDSB static host, copy `index.html`, `styles.css`, `app.js`, `data.js`, and the `assets` folder. A board CMS may require a separately approved static directory or permission to run JavaScript.

- `index.html`: page shell and HDSB branding.
- `styles.css`: responsive layout, focus states, and print styling.
- `data.js`: topics, proposed progressions, prompts, supports, and solutions.
- `app.js`: course and topic navigation, topic search, and curriculum notes.
- `assets/hdsb-logo.svg`: logo sourced from the HDSB website.

There are no application dependencies, accounts, analytics, or student-information collection. Hash-based routes support links directly to courses and topics. Financial scenarios are fictional.

## Verification

JavaScript syntax checks pass. The original prototype was browser checked across all 24 course/topic views, including course highlighting, search and no-match results, solution disclosure, cross-course navigation, and keyboard skip-to-content access. Home, course, and topic layouts were checked at phone width. Numerical solutions were reviewed against their stated assumptions. Printed output and full accessibility certification remain unverified.

## Next content work

Map the HDSB-approved MAT1L/MAT2L expectations and source pages to each topic; check Grade 7/8 links and missing course coverage; inventory existing HDSB resources; then expand student and teacher materials.

## Change record

- 2026-11-30: Initial HDSB-branded planning prototype; prepared for GitHub Pages and later HDSB hosting.
