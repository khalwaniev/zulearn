# Zulearn website

The active site serves the numbered [Learning Path and Problem Bank](learning-path.json) from one manifest. [Current scope and audit](../LEARNING_PATH.md) describes the competition practice links and the selected resources. Checkmarks save to browser storage. The current checks are `node scripts/test-learning-path.cjs` and the [PR and Pages acceptance workflow](../.github/workflows/zulearn-acceptance.yml).

## Historical interface and curation, 2026-11-28

The inventory, GitHub progress workflow, acceptance results and screenshots below describe the historical deployment at `e6a1b604a94ca913ce2279052f85481c332f9ab4`. Run its scientific byte-integrity verification from that checkout.

This interface supersedes the earlier five-page UI and concept-level checklist. The scientific curriculum and original source materials remain preserved. The reviewed starting commit is `0dd9efc2960ece62712b2df753663197ee7934ac`.

Scientific content was newly reviewed against `6a482af3b8758730ff8662cd4c5b862def219c1f`. See the persistent [scientific curation evidence](../research/curation/2026-11-28/README.md); the inaccessible earlier Deep Research artifacts are not used.

The two primary destinations are **Learning Resources** (the default homepage) and **Problem Bank**. Deep-ML and TensorTonic deliver their own learning content. Zulearn organizes resources, stages self-reported branch completion, and exposes retained practice with honest provenance. It does not schedule learning or infer mastery.

## Resource hierarchy and checklist

`Platform → Parent category → First-level branch → Informational contents`

Only selected, trackable first-level branches receive a completion checkbox. Provider categories, concepts, individual problems and internal chapters do not. Progress at category/platform level derives from selected branch records. Selection controls are separate from completion checkboxes. Optional resources can be added with a bounded scope; removing one preserves its committed history. Pending complementary sets cannot enter the confirmed checklist until reviewed and their scope is established in the registry.

| Platform | Parent category | Named branches | Initially selected checkboxes |
|---|---|---:|---:|
| Deep-ML | Deep-Path Everything | 14 | 14 |
| Deep-ML | Learning Paths | 13 | 0 |
| Deep-ML | Labs | 120 | 0 |
| Deep-ML | Projects | 157 | 0 |
| Deep-ML | Collections | 24 | 0 |
| Deep-ML | Courses | 2 | 0 |
| Deep-ML | Math | 24 thematic sets | 0 |
| Deep-ML | Intuition | 16 thematic sets | 0 |
| TensorTonic | Study Plans & Roadmap | 34 | 2 |
| TensorTonic | Projects | 28 observations | 0 |
| TensorTonic | Research Paper Tracks | 29 | 0 |
| TensorTonic | Labs | 1 | 0 |
| TensorTonic | ML System Design | 58 | 0 |
| TensorTonic | Articles | 8 thematic groups | 0 |
| Zulearn | Lessons | 2 chapters | 2 |
| Zulearn | Problem Bank | 9 thematic branches | 1 bounded foundational selection |
| Zulearn | Selected Courses | 5 bounded selections | 5 |
| Zulearn | Research Papers | 17 | 17 |
| **Total** | **18 parent categories** | **561** | **41** |

The 41 selected units are 14 primary parts and 27 bounded complementary selections, including one newly reviewed foundational practice branch. These are not 40 compulsory full courses. All nonprimary selections can be removed. There are 512 other selectable catalogue branches and eight inactive problem sets; neither adds a default obligation. Counts are named navigation scopes/observations, not a unique-exercise count. Provider categories/observations can overlap.

The inventory is [resources.json](resources.json). Every branch states its title, local identifier, provenance or source URL, source-link type, selection status and completion scope. A local observation identifier is not a provider identifier. Missing direct URLs link to the actual provider category with an explicit label. Large categories disclose the first eight optional rows, then offer “Show all”; search includes the full named inventory. All 1,853 original factual observations remain unchanged in [the source inventory](../data/catalogue/inventory.json), including earlier snapshots. The five recovered TensorTonic project-category listings remain informational inside Projects.

### Deep-Path Everything

Exactly `UNIT-DP-01` through `UNIT-DP-14` are manual part records. `UNIT-PATH-D` is derived. The 112 concept IDs, their original ordering, prerequisite mappings, and 3,185 observed activity occurrences remain informational. Checking a part reports its relevant learning scope, with established exclusions/deferrals retained. It creates no concept/problem records and establishes no independent mastery.

| Before | Current |
|---|---|
| 222 manual units; 31 derived parents | 41 initially selected branch units; one legacy-ID derived Deep-Path parent, plus category/platform summaries calculated directly |
| 112 mandatory Deep-Path concept units | 14 part units; zero mandatory concept units |
| 11 individual conditional TensorTonic tasks | Two bounded selections containing those tasks informationally |
| 52 individual worksheets and 14 challenge units in checklist | Candidate practice grouped thematically; independent challenges preserved in GitHub and deferred from this UI |
| 508 canonical identities | All 508 preserved; 486 additional local resource-scope identities plus 46 new curated activity identities; 1,040 distinct registry identities |

### Full provider resources and local selections

The TensorTonic Language Modeling from Scratch branch covers **ten conditional transfer tasks** selected previously. It does **not** mean completion of the full provider plan (62 problem occurrences, 17 quizzes, 17 chapters). The other selected TensorTonic branch covers only the conditional bootstrap task in the first roadmap module. The other 20 named plans and the remaining roadmap modules are discoverable and optional.

MIT 18.06, MIT 18.02SC, MIT 6.042J, Harvard Stat 110 and Stanford EE364A have bounded sections explicitly preserved from the approved mathematics curriculum. Completing one reports only that selection. Paper assignments preserve their original reading/derivation/implementation limits; they are distinct from a provider's paper implementation track.

New selections default to a bounded complementary scope. Full-provider completion is a separate explicit choice, available only for resources whose scope permits it. Changing an already completed scope requires a separately reviewed reset; an old record cannot silently certify new work.

## Problem Bank and scientific evidence

[complementary-audit.json](complementary-audit.json) now displays five validated dispositions. The actual 119 existing candidates were reviewed, and the foundational source pool and conditional native referrals were expanded through fresh inspections.

| Disposition | Current activities | Meaning |
|---|---:|---|
| Confirmed complementary practice | 43 | Exact OpenStax prerequisite problems: 4 retained identities plus 39 new source selections, with checked solutions/rubrics |
| Independent assessments | 76 | Optional retained proof, algorithm, research and domain checks; no claim of a unique provider gap |
| Native referrals | 18 | 11 retained and 7 newly inspected TensorTonic references, conditionally selected for named demands |
| Deferred | 32 | Preserved historical practice adding no default workload |
| Unresolved | 7 | Incomplete source evidence or insufficiently specified advanced studies; excluded from confirmed practice |

The 119 existing candidates divide into 4 confirmed, 76 assessments, 32 deferred and 7 unresolved. The additional 39 confirmed source problems and 7 native references bring the displayed inventory to 176 activities. The eight confirmed prerequisite demand groups are **not** eight whole mastered competencies. Global provider exclusivity remains unknown; the null global unique-gap value is deliberate.

The first action after the existing fraction explanation is **OpenStax Try It 4.1**. The selected pool covers visual fractions, fraction operations, decimals, ratios/percents, signed quantities, powers/order, negative exponents and elementary algebra. Follow local prerequisites and the adaptive stopping rule. The full pool is not an entrance gate. Roots, scientific notation, percentage-change/unit transfer and intermediate algebra still need precisely selected follow-up tasks; their historical teaching sources remain intact.

Only `UNIT-PRACTICE-F` is newly activated, with the 43 named source problems and a bounded completion rule. No individual-problem checkboxes are added. The 76 optional assessments do not create new mandatory branches or silently enlarge any completed scope. A completed branch reports only its selected scope and cannot certify its constituent tasks or independent mastery.

The full evidence lives in [research/curation/2026-11-28](../research/curation/2026-11-28/): the source ledger, all fourteen provider-category inspections, all 119 adjudications, full 109-competency coverage matrix, confirmed bank, resource selections, mathematical verification and frontier benchmark. The seven inaccessible research artifacts and their aggregate claims are excluded, not reconstructed.

Current whole-competency coverage is **69 partial**, **11 insufficient depth**, **29 unresolved**, and **0 fully confirmed** under the strict complete-row definition. Partial content availability is distinct from a learner outcome. No learner mastery or institutional equivalence is asserted.

Public provider bodies are unevenly accessible. Deep-ML Math inner statements and several dynamic project/course/path contents remain unresolved; some TensorTonic plans show subscription notices, and full notebooks/hidden graders were not executed. Native instruction already includes leakage, numerical experiments, graph learning and feature interventions; generic claims of their absence are rejected. The new bridge is a bounded pre-Python allocation for the known entry needs, not a proof of absence everywhere in either platform.

The historical 2023 Putnam problems-only PDF currently contains covers, so the same A1 identity links to the verified MAA problems-and-solutions document. MCS Problems 5.7/5.8 use printed pages 146–147, correcting the historical page-fragment offset. OpenStax §4.2 #78 is fraction simplification. Historical identities and source evidence remain preserved.

Zero new exact cross-platform duplicate pairs or completion merges are verified. Pedagogical equivalence only supports a resource choice; it never fabricates completion. Third-party statements remain at their lawful source, and solutions are hidden behind disclosures. After viewing a solution, use a fresh instance for independent transfer.

## Authoritative progress and batch publication

**`docs/progress.json` on GitHub is the single committed progress store.** It remains unchanged by this implementation. There is no progress database, browser-local progress ledger, automatic platform synchronization or automatic GitHub commit. Only the theme preference uses local storage. Staged changes stay in tab memory; leaving with uncommitted changes triggers a warning.

The inline “Review changes / Save progress to GitHub” panel provides undo per branch, discard, clipboard fallback and committed-file verification. A checked staged box is explicitly labelled staged; the committed numerator does not change until read-back verifies publication.

The backward-compatible progress schema remains `schema_version: 1`, with the existing `records` and optional `next` fields. An optional `selections` object stores explicit branch selection and bounded scope. Old evidence, canonical identifiers and lane pointers remain valid. No automatic history migration or child inference occurs. The old hierarchy is preserved at the reviewed baseline in Git history.

### ChatGPT progress update

Only after the learner explicitly authorizes publishing a concrete batch:

1. Read the latest `main` registry and `docs/progress.json`, retaining the current progress blob SHA and branch HEAD.
2. Compare **both** each `previous` record and `previous_selection` against the latest file, including when only completion is changing. Stop on a conflict and review that branch. Do not overwrite a changed scope.
3. Validate and merge with production [model.js](model.js) `applyBatch`. Only trackable first-level branch IDs are permitted. Reject concept, worksheet, individual problem, derived parent, internal chapter and unverified-set updates. Branch checkbox batches support `completed_reported` or `not_started` with empty evidence only. Historical independently reviewed evidence remains valid but is not fabricated by checkboxes.
4. Preserve every unrelated record, selection and `next` pointer. A scope change on completed work requires an explicit reset. Removing a selection preserves its historical record.
5. Commit using the latest GitHub contents blob SHA or an expected-HEAD compare-and-set. A validation performed earlier does not replace the write-time precondition.
6. Read the committed file back and verify the exact requested changes. Only then claim the progress was saved. The website's “Verify committed progress” reads the latest raw GitHub file, compares all staged changes, and clears the proposal only when it matches. Network failures or mismatches are displayed as incomplete verification.

A local merge helper is available for an already authorized update:

```bash
node scripts/progress-batch.cjs --authorized latest-progress.json batch.json merged-progress.json
```

This writes a separate validated proposal, refuses existing output paths, and does not commit. `--authorized` records an authorization already obtained; it is not a substitute for the learner's instruction. Private notes, scores, research or raw proprietary exports must not be inserted into public progress.

## Development and verification

There is no runtime framework, paid API, package install or database. GitHub Pages serves `/docs`. Production reads same-origin JSON, so initial rendering does not depend on cross-origin raw GitHub access. `syllabus.json` is a generated, SHA-256-linked display projection of the unchanged scientific source JSON; it is not a second editable curriculum authority.

```bash
node scripts/test-learning.cjs
python research/curation/2026-11-28/verify_science.py
```

The historical `simplify-learning.py` generator recreates the earlier pending snapshot; do not rerun it over the current curated content. No replacement build system is introduced. The original nonhierarchy activity fields, frozen sources and real progress remain unchanged. The tests execute the actual production model with actual repository data. They check hierarchy, legacy identities, aliases, scope boundaries, no fabricated completion/mastery, selection, conflicts, authorization, unchanged progress and protected bytes. Current receipt: **222 production assertions and 827 scientific/provenance checks passed; 83 protected source files byte-identical**. The original 30-file curriculum package, 109 competencies, 112 concepts, 14 independent assessment definitions and 1,853 source observations remain intact.

The deployed content passed scoped live Chromium review at **1348 CSS pixels**, in light and dark mode, plus observed narrow CSS widths of **337, 269 and 449 pixels** through standard browser zoom in an owner-approved isolated Zulearn window. No measured horizontal overflow occurred. Interactions checked status counts, source/solution disclosure, exact fraction checking, source identifier search, fourteen Deep-Path controls, a single foundational proposal, review/discard and unchanged committed progress. Zoom and theme were restored and the isolated window closed. The [browser receipt](../research/curation/2026-11-28/qa/browser-acceptance.json) records original screenshots, exact viewport heights and limitations. Native geometry was fixed and organization policy disabled DevTools; exact 320/390px viewports and physical mobile devices were not tested. Earlier screenshots in `docs/qa` remain historical evidence. The only HTML change is explicit static cache keys on the two existing script references; layout markup and CSS remain identical.

Legacy Today/Master Path routes open Learning Resources. Progress/Checklist opens the inline save panel. Old exercises open Problem Bank with their current reviewed disposition; concept/part links open informational contents of the appropriate part. Tutor/Challenges link to preserved GitHub sources without creating extra pages.
