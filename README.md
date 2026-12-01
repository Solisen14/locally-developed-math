# HDSB Mathematics Curriculum Hub

An HDSB-branded planning resource for locally developed mathematics. The home page has separate Explore MAT1L and Explore MAT2L panels.

## MAT1L curriculum navigator

MAT1L is organized by the source strand headings, then overall expectations, with specific expectations as subgroups. It contains 14 overall and 80 unique specific expectations: 13 overall and 74 specific expectations from the 2005 LDCC curriculum, plus one overall and six specific financial literacy expectations from the TDSB November 2026 submission. The financial literacy addition is labelled as a submission; this document does not establish HDSB approval.

Search supports expectation wording, headings, and codes. Overall expectations expand to show specific subgroups. Each specific expectation has a direct link, for example `#expectation/MAT1L/DPR1.03`. Expand all and Collapse all support browsing. Earlier MAT1L draft topic URLs now open the curriculum navigator.

The three literacy overall expectations have no separate numbered specific-expectation block in the source. The strand’s specific blocks are repeated beneath those overalls for navigation, with an explanatory note. Counts use unique codes. The website’s parent-child arrangement does not assert an official one-to-one mapping.

## Mandatory content rule

**Use the exact wording in the curriculum documents for curriculum expectations. No paraphrasing, shortened examples, modernization of examples, invented expectations, or silent corrections. Preserve the original codes and punctuation.** Interface instructions and clearly identified teaching materials are separate from curriculum quotations.

`mat1l-curriculum.js` holds the quotations separately from display logic. Layout whitespace is normalized. Fractions lost in conversion were checked against the original PDF. See [CURRICULUM_SOURCES.md](CURRICULUM_SOURCES.md) for sources and notation details. Any curriculum-text edit requires comparison with its source before publishing.

## MAT2L curriculum navigator

MAT2L uses the same shared navigator as MAT1L: source strand titles, overall expectations, and specific-expectation subgroups, with search and direct links. It includes 12 overall and 58 unique specific expectations: 11 overall and 52 specific expectations from the original curriculum, plus the separately labelled TDSB financial literacy additions. The same mandatory exact-wording rule applies to both courses. Earlier MAT2L topic routes open its curriculum navigator.

## Hosting and transfer

Plain HTML, CSS, and JavaScript; no build step or application dependencies. GitHub Pages serves `main` at `/ (root)`. To transfer to an approved HDSB static host, copy the HTML, CSS, JavaScript, and `assets` folder. A board CMS may require permission to execute JavaScript.

- `index.html`: shell, branding, and script order.
- `styles.css`: shared responsive design and accessibility styling.
- `curriculum.css`: MAT1L curriculum layout.
- `data.js`: original MAT2L topic planning data.
- `mat1l-curriculum.js`: exact MAT1L expectation quotations and source metadata.
- `mat1l.js`: shared curriculum grouping, search, and direct expectation links for both courses.
- `mat2l-curriculum.js`: exact MAT2L quotations and source metadata.
- `app.js`: navigation, home, MAT2L views, and source notes.
- `assets/hdsb-logo.svg`: HDSB logo.

No accounts, analytics, or student-information collection. Financial examples in the older draft are fictional. This remains a planning resource and does not imply board approval.

## Change record

- 2026-12-01: Replaced MAT2L draft topics with exact source expectations; shared the existing MAT1L navigator across both courses; retained the MAT1L quotation data unchanged.

Validation for the MAT1L revision: all 94 unique expectation codes accounted for; quotations compared with the supplied text and original PDF; mathematical notation checked visually; JavaScript syntax and renderer checks passed. Live browser checks passed for search by code, empty results, expand/collapse, direct links with focus, keyboard disclosure, source notes, home navigation, and earlier MAT1L topic URLs. Desktop and 500px-wide layouts showed no horizontal overflow. The existing MAT2L budget activity and solution disclosure passed a regression check. Full accessibility certification and printed output have not been assessed.

- 2026-11-30: Replaced MAT1L draft topics with source-verbatim overall/specific expectations; distinguished TDSB financial literacy additions; retained MAT2L planning draft.
- 2026-11-30: Initial HDSB-branded planning prototype and GitHub Pages hosting.

## Grades 7–10 scope and sequence

The `#progression` route connects selected expectations in eleven topic groups across Grade 7, Grade 8, MAT1L and MAT2L. It is available from the landing page and both course pages. It is not complete course coverage or a prescribed teaching order. Elementary quotations are stored in `progression-data.js`; MAT1L/MAT2L quotations are resolved directly from the existing curriculum data so wording is not duplicated. `progression.js` renders four columns, with two- and one-column responsive layouts. Financial literacy source status is preserved, and the matching wording in both courses is made explicit.

December 1, 2026: removed the planning badge and promotional headings, changed Learning Hub to Curriculum Hub, enlarged the landing introduction, and restored access to selected Grades 7–10 curriculum connections. Existing curriculum pages and financial resource disclosures remain in place.
