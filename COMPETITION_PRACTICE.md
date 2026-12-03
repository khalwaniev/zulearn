# Competition-specific complementary problems

Original synthetic exercises; no privileged benchmark access. Completion is not mastery. Work a fresh variant without AI or solution access.

## CP-01

**Typed grid-program search with held-out compositions.** Implement deterministic typed Grid→Grid primitives rotate90 clockwise, reflect_horizontal (reverse columns), recolor(1→2), crop_nonzero (empty unchanged). Enumerate identity and sequences up to length 3, fixed lexicographic primitive order. Compare BFS and mismatch-priority search; mismatch = Hamming distance for equal shapes, otherwise max(target cells, actual cells)+1. Count one budget unit for every attempted primitive application to one concrete input on a cache miss, including shape mismatches or failed applications; identity, cache hits and pure comparisons cost zero units but log all hits, misses and comparisons. Budget 50 support/query primitive misses total per method; reserve query execution capacity before admitting a candidate; stop before exceeding budget, report incomplete candidates. Cache keyed by primitive, typed input shape/content and parameters. Support-compatible does not mean semantically equivalent: merge continuation nodes only if type, full intermediate outputs on all visible support AND query inputs, remaining depth and any grammar/history constraints match; retain deterministic representative and preserve distinct query predictions. Never inspect query labels until predictions and ranking frozen. Worked fixture: support inputs [[1,0,0],[0,1,0]]→[[0,2],[2,0],[0,0]] and [[0,1],[1,1],[0,0]]→[[0,2,0],[0,2,2]]; query [[1,0],[0,0],[1,1]]. Rank support-consistent candidates by fixed length/lexicographic order. Report support coverage, unique query outputs, rank after reveal, runtime and budget. Fresh assessment: have a separate tutor create a new bounded grammar task and retain its generating program/query label privately; receive only support pairs and query input, freeze candidate log before requesting reveal. Do not use the worked generating rule as a held-out test. Extend by inventing one safe pruning invariant and falsifying it on exhaustive tiny instances.

<details><summary>Hint</summary>

Cache primitive transitions, not support agreement. Include remaining depth in a continuation-state equivalence key.

</details>

<details><summary>Solution / checks</summary>

Worked target is rotate90 then recolor; first query output [[2,0,2],[2,0,0]]. All support outputs above follow that composition. A continuation merge is valid for this deterministic grammar only when every continuation allowed in either state is allowed in the other and receives identical inputs; this does not imply equivalence on arbitrary grids. A mismatched shape still consumes a primitive miss. No fixed rank is promised under a finite budget.

</details>

## CP-02

**Deadline-aware perception–action loop.** Simulate one nonpreemptive worker; frame arrivals [0,50,100,150] ms, durations [80,10,80,10], correct actions [RIGHT,LEFT,RIGHT,LEFT]; final deadline 200. At each timestamp process old-frame deadlines (dispatch legal NOOP once if no timely action), then arrivals, then completions, then start next job. A result must finish strictly before its frame's next arrival/final deadline and dispatch at completion only once; a completion exactly at deadline is stale. Compare FIFO vs newest-frame-only (replace queued frames on arrivals, never cancel running work). Record dispatch times, stale rejects and discarded queued frames. Burst fixture arrivals [0,10,20,30,40], durations [35,5,5,5,5], final deadline 50; same event ordering, correct action RIGHT for every frame. Compare scheduler traces and timely counts. Synthetic parameters are not official GGA requirements. After running a legal default/random public policy, measure wall-clock latency p50/p95 on the actual permitted harness, logging frame age and deadline misses separately.

<details><summary>Hint</summary>

At 35 ms in the burst the active frame is 3; FIFO starts frame 1 while newest-only starts frame 3.

</details>

<details><summary>Solution / checks</summary>

First trace: stale completions at 80,180; timely at 90,190; fallback at 50,150. Burst FIFO starts 0,1,2,3,4; completions 35,40,45,50,55, all stale, 5 fallbacks. Newest-only starts 0,3,4; completions 35,40,45; frame 3 completion ties its deadline and is stale, frame 4 timely at 45; 4 fallbacks. Frame 1 and 2 are dropped. Count stale completions even after final deadline, but dispatch no action then.

</details>

## CP-03

**Unknown-goal exploration and belief-state planning.** Four equiprobable hidden worlds (rule R/S, goal red/blue). probe_rule and probe_goal reveal one hidden bit each, set_R/S sets the correct switch only, press_red/blue succeeds only with correct switch and goal; wrong press terminates, all actions cost one. No privileged state. Derive Bayesian belief, entropy reduction and information gained per action; compare random legal policy over all worlds and seeds 0–99 with budget 4. Unknown-symbol variant: two independent unknown binary permutations map actual rule/goal to observation symbols. Without calibration, prove observational non-identifiability for probe-only histories. Add calibrate_rule_R and calibrate_goal_red actions that return encoded symbols for known reference R/red without setting switch or revealing hidden world; each costs one. Budget 6, compare calibrated policy to random at same budget over all 16 joint worlds/mappings. Explain why probing a known bit twice adds zero information and when combining calibration and probe is useful.

<details><summary>Hint</summary>

Track hypotheses over world AND mappings. Calibration plus a probe resolves one true bit; either alone leaves it ambiguous.

</details>

<details><summary>Solution / checks</summary>

Original entropy 2→1→0; two probes, correct set, correct press succeed in 4. Unknown mappings add two bits (16 equiprobable hypotheses). Rule calibration, rule probe, goal calibration, goal probe reduce entropy by one bit each; set then press succeeds in 6. With probe-only histories flipping a hidden bit and its mapping leaves observations unchanged; identification is impossible without another informative observation/action.

</details>

## CP-04

**Cross-episode memory transfer without task leakage.** Build memory capacity 4 typed reusable primitives or context-conditioned rules, provenance and evidence status; keep task-local candidate hypotheses separate. Use CP-01 primitives and accounting; compare cold, raw retrieval and abstraction retrieval with matched 30 primitive-miss budgets, fixed task order and seeds, held-out compositions rotate→reflect and reflect→recolor. Only prior training feedback explicitly allowed by the actual benchmark may update persistent memory; for synthetic training use revealed training labels after scoring; evaluation uses support only and freezes persistent writes unless official rules explicitly authorize observable feedback. Support agreement is task-local, not universal proof. On contradiction, reject current hypothesis locally; retain a valid primitive or context-dependent rule globally unless its stated applicability is falsified. Example: support input [[0,1,0]]→[[0,2,0]], programs recolor and reflect_horizontal→recolor agree; query input [[1,0,0]] gives distinct predictions. Inject recolor(1→3); reject for this task, not universally. Log retrieval, evidence, misses, exact outputs and transfer failures.

<details><summary>Hint</summary>

Separate primitive semantics, rule applicability, and task-local compatibility.

</details>

<details><summary>Solution / checks</summary>

Example query outputs are [[2,0,0]] and [[0,0,2]]. Support signatures coincide, so merging them loses a possible query prediction. The 1→3 rule fails this support but may be valid in another context; global deletion requires evidence against the global claim. No empirical gain is required.

</details>

## CP-05

**Leakage-safe task adaptation and matched-budget evaluation.** Generate synthetic 3×3 grid tasks, with primitive tokens for rotations and color permutations, a bounded compositional decoder that can emit novel sequences, and fixed predeclared train/dev/evaluation families. Include known-program and held-out novel-composition cohorts; first verify oracle representability separately by enumerating allowed sequences. Compare frozen model, support-only local adaptation, and support-only adaptation with inverse-mapped augmentation; supervise only observable support input/output consistency (e.g. differentiable output loss or enumerated consistent-program marginal likelihood), never hidden generating program IDs or query labels. Training prior may use labeled synthetic training tasks, but evaluation adaptation must not. Leave one support pair out for local selection if sufficient support; freeze tie order, output up to two distinct grids, use identical candidate limits, wall-clock caps and accounting for augmentation/update costs. Restore base state_dict (parameters AND buffers), optimizer state, Python/NumPy/PyTorch CPU/CUDA RNG states when used, and train/eval mode before each arm/task; record exact reset equality, isolate task-specific randomness by seed. Use independent fresh families from a separate evaluator after tuning; log pass@1/pass@2 by cohort, oracle coverage, paired differences and costs. No forced gain.

<details><summary>Hint</summary>

A classifier over known whole programs cannot establish novel-composition adaptation; a token decoder can represent unseen compositions, but oracle coverage must still be checked.

</details>

<details><summary>Solution / checks</summary>

Verify inverse rotation round-trip, unique guesses, hidden-label invariance of generation/selection, and exact equality of restored model buffers/parameters, optimizer and relevant RNG/mode. Report expressivity failures separately from adaptation failures. Empirical accuracy is not predetermined.

</details>

## CP-06

**Offline single-device policy budget and fallback.** Separate open-loop fixed observation trace benchmarking (latency p50/p95, deadlines, stale rejects, memory RSS or peak allocated/reserved VRAM, no reward comparison) from closed-loop policy evaluation using actual synthetic or permitted public environment interaction with fixed seeds and equal episode limits. Compare fast, slow and two-tier policies; single device, offline, same legal actions. Use CP-02 strict deadline, dispatch once, legal fallback at deadline if none timely; never stale actions. Synthetic scheduling: at decision start remaining slack [20,80,10] ms, fast duration 12 ms, slow duration 50 ms, safety margin 5 ms. Choose slow only if slow duration + margin < slack; else fast only if fast duration + margin < slack; otherwise reserve fallback. If predicted slow overrun, no extra attempt unless actual remaining slack permits; define worker and dispatch accounting. Repeat fixed trace and closed-loop separately, report device and actual latency distributions; compare reward only from executed closed-loop actions, including fallback effects and state divergence.

<details><summary>Hint</summary>

Reserve budget for the fast policy too. A trace generated by another policy cannot supply counterfactual rewards.

</details>

<details><summary>Solution / checks</summary>

Schedule fast, slow, fallback. Timely simulated dispatch at relative times 12 and 50; fallback at 10 for third decision. Strict slack comparison avoids equality tie. Trace metrics are valid open-loop; reward estimates require environment transitions from each policy's own executed actions.

</details>
