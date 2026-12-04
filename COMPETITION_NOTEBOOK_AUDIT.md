# Competition notebook audit — Zulearn (2026-12-04)

Baseline `62818c86b3e62b61fdc876f4e3e52df775277469`. Original notebook files are not redistributed; the digests identify the uploads. ARC-Forge pinned at 307a50ac9112dbdac0c7ac1e27d3d26df4f4f388; AF3 at a1836decb836cd52cf2b27f5022f6838cee75df3. All cell indices below are zero-based; file line references are one-based. Static analysis only; no submission or training executed.

## 1. Integrity and scope

| Upload | Bytes | SHA-256 | Cells |
|---|---:|---|---:|
| arc-code-hs110-click(1).ipynb | 759046 | 0bf6405ffacfcf1fb9ffe2d37177042cdcc246c38b1d35f8f20c5065f8ce2dc2 | 7 (6 code) |
| gga-lb-0-360(1).ipynb | 251695 | 3073da598ccd5b417885e19ef75952b5021d2b30624f81bd4b5b06ac93a7e8e9 | 33 (21 code) |

ARC cell 1 BUILD carries 539 files; decoded archive has 539 files, 2,008,947 bytes, 52 Python, 56 JSON, 429 Markdown, 2 shell scripts, zero digest-prefix mismatches and zero Python/JSON parse errors. Both notebooks' code cells parse after stripping writefile magic. ARC BUILD commit 00a62b51141cbaa7684f23935ff6ca21a35885dc, dirty false. Public V35 archive has identical cell-source lengths and build identity, blob 2b59f0d8290f9126475fe43d4fb59849fa3dc770; repository maps it to submission 57678190/version 362591255. No byte-equivalence claim for notebook metadata/outputs. GGA upstream nihilisticneuralnet version 373376666 is credited, not the uploaded version. GGA cell 32 output explicitly reports non-rerun placeholder, ready at 541s, serving at 543s. ARC cell 6 output reports 110-game public oversampled 5400s rehearsal finished, with watchdog kills; not hidden score proof. No authenticated 0.360 score proof.

## 2. ARC V35 data flow and implementation

| Cell | Role |
|---|---|
| 0 | Build and pinned mounted input summary |
| 1 | BUILD, CFG and compressed source payload; inspect data, never execute extraction code |
| 2 | Staging definitions, paths, hashes, logs |
| 3 | Separate agent/harness environments, assets and model verification |
| 4 | Checkpoint page-cache prefetch, SHA per range |
| 5 | Pinned SGLang runtime, model/drafter launch, runtime contracts |
| 6 | Actual orchestration: stage files, stand-in official gateway for rehearsal vs official gateway in rerun, model and arm execution, receipts and summary |

V35 active config work/arc_code/configs/kaggle-competition-v14-c110-p8-dyn-v512r2-review-click.json: one RTX PRO 6000, TP1, 110 requests/games, served context 240k, 235k model context, 150k nominal compaction, dynamic minimum 100k, wall 32400s, prompts v14, reviewer r7. Read-only reviewers after 7200s when level stalled >=2700s; maximum 24 reviewers, total player/reviewer occupancy capped at 64 for this review admission, max six reviews/game, spaced 1800s, no launch in last 1800s. Agent sees text/grid/images and legal actions; game engine and scorecard isolated. Agent workspace contains code, notes and observation records; no privileged game state needed. Action6 click metadata describes visible cell/region. Reviewers inspect snapshots, deliver notes rather than act; context reminders/tail resume preserve reusable hypotheses. Per-game resource fencing, token limits, heartbeat, recovery and admission are engineering, not new learned weights.

Payload source map (all 539 files inventoried, active modules distinguished from historical variants):
- 29 src/arcforge/arc_code files: act_client generates CLI, arcgame and arcgame_c0l_r1 expose board/frames/objects/actions; observation.py components, crop, diff, translation and result encoding; receipt.py parses action evidence; recap.py compresses history; record.py render/PNG/video and ledger; gateway.py/engine.py/official.py/server.py implement environment bridge, middleware.py sessions/HTTP/observation routes; admission.py, bridge.py, errors.py, image_ref.py, tokens.py, manifest.py implement contracts; review.py snapshots/delivery, recovery.py, level_episode.py, level_seed.py, seed_snapshot.py, start_level.py, step_guard.py, workspace_tools.py, score.py and __init__ implement lifecycle, safety and measurement. Not every alternate entry is active in V35.
- work/arc_code/run_arm.py: CompactionBudget 1089+, open_game 1214+, workspace 1557+, run_slots 1827+, play 1956+, _play 2091+, harvest 2499+, corpus_provenance 2625+, metrics/heartbeat 2765+, main 3141+. Scheduler and admission, POSIX per-game fence, independent subprocesses, watchdog, context budgeting, model proxy and receipts. work/arc_code/review_scheduler.py/reviewer.py/review_notice.py handle read-only review; compaction_tail.py/reasoning_trim.py context management; act_images.py grid images; sampling_proxy.py model contract; prompts.py prompt selection; arms/codex.py active Codex adapter, alternate mini_aligned/pi/pi_aligned not assumed active; gen2 hooks alternate generation; jail.sh/fence_posix.sh/posix_fence.py runtime isolation.
- 53 arm config JSONs; 371 prompt Markdown, 56 reviewer prompt Markdown and two driver instruction Markdown are historical alternatives, not 429 independent deployed mechanisms. Three INT3 tuning JSON files, int3_deploy_runtime.py/sitecustomize.py and sglang_tree.py audit/install runtime. External SGLang archive contains 4,943 files according to manifest, not embedded in the upload; external packages not audited bytewise.
- Qwen3.8-Flash-Next QAD R (model mount version 3), INT3 GPTQ routed experts 512→320, W3A8 runtime, protected dense precision; PLE INT5 host storage, NVFP4 KV, sparse QSA/HiSparse history, gated recurrent state snapshots/resume, DFlash eight-layer block drafter width 4, rejection verification, 16k vocabulary, temperature 0.7, SGLang 0.5.20 fork, Codex p8. See CFG cell 1 and launch cell 5. Actual V35 is QAD-only; later V40 swaps v8 RL after 21600s. AF3 separately uses asynchronous rollout/train, routing replay and group advantages; no claim exact shared trainer.

Mathematics: graph connectivity and object equivalence, grid transformations, search and hypothesis testing, partially observed interaction, state abstraction, context/session memory, stochastic autoregressive sampling, KL distillation, Hessian-weighted GPTQ, attention/recurrent state and queue/budget accounting. Existing D001/D034/D035/ALG-SYN/CP-01/03/04/D049/D041/D084/D085/D083 cover fundamentals; source integration now makes legality, provenance and measurement explicit.

## 3. GGA active data flow and cell inventory

| Cells | Role |
|---|---|
| 0–4,6,8,10–11,19,29,31 | Authorship, earlier reported scores, change hypotheses, sections and sample solver credits; descriptive text can be stale |
| 5 | Kaggle input discovery, Chromium, Playwright, Xvfb, NumPy seed, environment |
| 7 | Offline Python 3.12 environment, Pennyroyal v2.5.3 wheelhouse, AutoRound INT4 model, drafter view, tokenizer/token-map checks, model launch and prefetch |
| 9 | FlashNextBackend + BackendManager; local API, greedy/no thinking, readiness, retries/restart |
| 12 | Actor/coach, command grammar, parser, compiler, image processing, observation/effect ledger, crop, fallback |
| 13–17 | Write perception, action library, optional picker and TwoTierAgent modules |
| 18 | Active wrapper inherits TwoTierAgent only for start step; orchestrator=None, _NoPicker; MODEL_AGENT=QwenAgent |
| 20–28 | Package and sample-only dispatcher, four pixel solvers, generic fallback and scripted local agent |
| 30 | Active Agent inherits Dispatch and uses StartStepAgent as fallback |
| 32 | Wait for startup deadline, write agent import, launch GGAInferenceServer |

Actual hidden/unknown-game path: observation JPEG + allowed metadata/tools → Dispatch (game identity/brief only for known sample routing) → generic start-step Scene/color/ink probes → QwenAgent screenshot crop + grid overlay + short log + coach notes → local model actor emits one compact command line → parse_program → ToolTable/Compiler → permitted sequence/single Action → later observation. BackgroundCoach one outstanding asynchronous request (cell 12), 15s planning interval or stalls/large changes, minimum gap 6s, discard advice older than 12s. Actor greedy, 56 tokens, newline stop, 0.25s minimum padding (not hard deadline), HTTP timeout 15s; coach 260 tokens, timeout 60s. Two requests allowed on one GPU. Cell 12 QwenAgent._step aligns change to run_entry before promoting next_entry; estimates delay using 0.7 old + 0.3 measured, clamps to [0.2,1.5]; commits timed program up to 1.5s using skip unless large change/refusal; last good fallback, no-op/stall detection; trailing hold 1600ms; nominal 5000ms program cap checked between ops, not a strict proof of total cap. Frame change is proxy evidence, not causal reward. Coach stale test is age-based, not a proof of state compatibility. _new_game resets notes, logs, frames, pending pointer, no-op memory; no explicit persistent cross-game learned knowledge in active agent. Shared model server/coach executor does not establish continual learning.

Cell 14 Scene: 96×60 nearest-neighbor image, RGB buckets, histogram total variation 0.5 sum |p-q|, rare-color connected components and ink-layout overlap for menu detection. Histogram ignores spatial layout; false matches and animation require tests. Cell 12 content_box/_update_crop: flat-border threshold, growing union and conservative full-frame fallback; Compiler.pix maps 0–999 to crop endpoints with width/height minus one. ToolTable obtains schema; Compiler produces timed holds/taps/clicks/drags, releases keys, degrades to single legal actions after sequence refusals. Test bounds and actual activation receipt. Cell 16 pickers are written but active cell 18 passes _NoPicker; do not mistake optional classes for active learned policy. Cell 17 _menu_state/_start_candidate uses opening layout and probes from controls, not a trained classifier.

Serving: model mount dfranzen/intel-qwen3.8-flash-next-w4a16-autoround version 1 and albucino drafter version 1; Pennyroyal wheelhouse, SGLang 0.5.19+gd00d88efc8d6, torch 2.13.0+cu130 (saved output), target quant_method auto-round bits4, FP8 KV, BF16 recurrent state, TP1, context 32768, MAXREQ=2, memfrac .94, NEXTN 3 steps/4 draft tokens, restricted 64k token map with tokenizer digest. ARC uses different checkpoint and DFlash; model comments (125B/6B active versus ARC report 176B backbone) are not sufficient to equate model size. External model/config/weights are not attached. GGA notebook is inference-only: no gradient update or RL training loop.

Sample solvers (never evidence of hidden transfer):
- Cell 23 Asteroid Capitalist: _components/_merge/_perceive, nearest matching _match, _sim discrete position/velocity, _choose finite candidate rollout and _cost time-weighted risk/obstacles, lead aiming. Transfer mathematical tracking, kinematics and receding-horizon optimization on abstract non-game-specific systems, not game-specific constants.
- Cell 24 Blarglike: Grid.find/parse, read_hud binary glyph templates, bfs/path_to, chase depth-3 expectimax, _tour subset DP over (visited mask,last), maximum remaining battery dominance and lexicographic reserve/collection/remaining charge objective. Derive conditions for dominance (monotone transitions and same future state), complexity exponential in item count, counterexample when resource is nonmonotone. Transfer resource-constrained routing and stochastic lookahead.
- Cell 25 Cavebots: color classification, tunnel detection, plan_pocket BFS, Manhattan/Chebyshev reachability and safety checks, finite local planning. Transfer invariants/constraints; do not reproduce source-derived game-specific shortcuts for evaluation.
- Cell 27 Off Line: components, crop, perceive, measure_fall/learn/check_rule infer speeds, solve backward time-indexed lattice DP with valid states, forecast costs, legal displacements; compare replanning to open-loop execution. Cell 26 generic is a separate fallback, cell 28 scripted agent used locally, final cell 30 uses model fallback. Game-specific solver constants are not general competencies.

Useful recurrence: V_t(s)=min_{a in legal(s)}[c_t(s,a)+V_{t+1}(f(s,a))], terminal V_H; implement finite lattice and compare exhaustive oracle. For stochastic branches use expectation. For delayed control use state estimate at action-activation timestamp, not inference-start timestamp. Scene motion does not establish action effectiveness; paired intervention and matched closed-loop trials needed.

Author notebook markdown reports start-step small-model local benefit, public scores affected by sample specialists, latency delay study (0.825→0.259 at 0.4s→0.118 at 1.25s on one public scripted game), failure of some classifiers/crops/restart approaches, and public board variability ~0.01. These are author reports, not new measured results or hidden generalization. Actual saved notebook is placeholder only. Official benchmark: https://generalistgaming.org/benchmark/ and /faq/ — sequential 32 games, 10 minutes each, real time, one offline GPU, memory may carry. Notebook public/private partition claims not authenticated independently.

## 4. Exact ARC-Forge MIS

C2/D3 resolved config.json: stream, group size 24/16, live episode batch 576/256, max_staleness 8, temperature 1, top_p .95/top_k 20, adv_normalization none, loss_reduction prompt, algo mis, bounds .2 and 5. C2 LoRA r4@30, ARC3 D3 dense full v8@20; neither RL patch in uploaded V35. Group-centered A_i=R_i-mean_g R; drop zero-advantage group; H retained groups, T_g total generated loss tokens across retained episodes of group. coef=A_i/(H*T_g), not per-sequence normalized. pi and mu use recorded support, r=exp(logpi-logmu), w=stopgrad(r*indicator(.2<=r<=5)), L=-sum(coef*w*logpi). Out-of-band tokens discarded for either sign, not clipped. No extra trainer division. Restrict current softmax to rollout kept support; full-vocab pass diagnostic only. Derive gradient -sum(coef*w*grad logpi); masking biases estimator, cannot claim unbiased full-trajectory IS. Async version lag and exact generated token/behavior logprob, media, routing and loss masks are material.

Pinned references:
- https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/work/qwen38fn_rl/SPEC.md#L7-L72
- https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/work/qwen38fn_lora/rl_loss.py#L213-L246 and #L295-L319
- https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/run_records/C2/config/config.json and D3/config/config.json
- C2 code/prepare_rl.py:585–598,939+,1766; D3 code/prepare_rl.py:601–614,877–925,1029–1038,1872; D3 train_rl_service.py:128–145,768,809; C2 train_rl_service.py:119–134,715,756.
- ARC2 all-tests exact reward. ARC3 note: correct clear with action ratio u=a/b <=1 uses 0.9+0.1(min(115,100/u²)-100)/15, otherwise 0.9 exp(-5(u-1)); threshold-triggered window handoff uses min(judge tier, clear_reward(actions+estimated remaining,baseline)); early self-window or other stop zero. D3 resolved judge backend codex, gpt-6-astra medium. Note judge is learned supervision, not entirely verifiable reward. Report reward shaping/judge error and action cost separately.

## 5. Training-data contamination boundaries

- Verified exact set intersections from C2/D3 as-run lists: C2 90 train, 60 holdout, intersection 0. C1 selection equals 90 training IDs: 60 from public eval120fix, 30 audited hard. Seven excluded ambiguous public eval IDs (five alternatives plus abc82100/faa9f03d) are all in the recorded 60 holdout list; therefore the list is not a proof of unambiguous blind test. The audit549 README reports 526 no-counterexample, 11 confirmed ambiguities, 12 uncertain; no-counterexample is not uniqueness proof.
- D3: 235 seeds from 18 public game prefixes, 2 held-out seed IDs both s5i5, intersection 0, s5i5 absent from D3 train game prefixes. Public 25 games used for development. Thus held-out-from-this-run is not held-out-from-all-development; run root explicitly public25-contaminated. No hidden game overlap proven or inferred.
- Chen/Frieder November 2026 technical report §7.4, §14.2, Appendix C.3: QAD R 723M supervised tokens, 20.6% from evaluation-derived parent/family pools: quality300 10.2%, independent1000 6.1%, nvarc_full 3.4%, synth108 0.9%. This is a pool-provenance share, not a semantic duplicate rate. IDs disjoint does not imply family disjoint. ARC2 120 public tasks used locally, corrected six tasks, 60/60 development/holdout; named RL holdout excludes only that run's training IDs, not earlier data. DFlash corpora include Nemotron and NVARC rollouts; their full provenance is not certified clean.
- Base-model pretraining overlap unknown. Hidden Kaggle evaluation separately scored; no proof of complete contamination absence, no evidence here of hidden answer access, no claim of rule violation. Report §14.2 rejects two early local ARC3 evaluations for isolation failures; later restrictions and positive controls help, but later training-checkpoint lineage and exhaustive external data not verified.
- Sources: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/run_records/C1/lists/ctx64k90v2-20261029.selection.json ; C2/lists/train.txt and heldout.txt ; D3/lists/train.txt and heldout.txt ; https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/work/qwen38fn_rl/probes/arc2_ctx64k_20261029/audit549/README_en.md ; https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/work/seed_bank/TRAINING.md ; paper App C.3 pp.75–76. Dataset card https://huggingface.co/datasets/ycchen/arc-2026-training-data unavailable during audit. Recommended own protocol: hash examples and source families/parent generators, hold out game families rather than snapshots alone, freeze development selections, reserve unseen seeds, isolate support-only adaptation, separate public leaderboard from final private generalization, report uncertainty and compute.

## 6. Entire path and provider comparison

All 180 active leaf titles, sections and scopes enumerated; repository snapshot includes 112 concepts and 1853 observations (including historical aliases; 79 TensorTonic problems and 17 quizzes in this snapshot, not full live catalog). Existing resources retained: arithmetic/algebra/geometry/linear algebra/calculus and probability support derivations; graph proofs/search/DSL/CP-01 support grid transformations, subset search and invariants; D007/D008/D015 and leakage/CP-05 support scientific evaluation; D034/D035 perception; D069–D078 classical RL and planning, D077 game search, D068/TT world-model project learned dynamics, CP-03 unknown-goal belief; D036/D061/CP-04 memory; D059/ReAct agent loop; D054/D041/D056 learning; D049/D083/D084/D085 model serving; D082/CP-02/CP-06 real-time budget. No need for broad new deep architecture, GPU kernel or distributed-systems survey. D109 is the one newly activated native concept with a documented kinematics/filtering gap. Existing native scopes and original six bank tasks are reused.

Provider adjudication: D109 8 observed problems (not exact live list); D034 28 observed activities; D056 77, historical 62-step RL path retained as alternative, 24-step RL Fine-Tuning from Scratch project and TT group advantages/clipped GRPO problems can supplement if distinct. Native math items 0294,0639,0520,0849 and 0331 observed; optical flow alternative not separately required (not deployed). D108 systems design, D086/087/088/089 kernels/parallelism/serving and D096–098 compiler construction remain deferred pending measured bottleneck; GGA action compiler is a small domain language, not a GPU compiler. No mandatory Kalman filter claimed deployed. No automatic D063 or other specialist activation. Full authenticated provider activities unavailable, so no exact dedup guarantee. Use relevant native work first; original tasks only for integration, accelerate exact repetition after independent competence. All prior deferred resources remain historical; no new removal.

## 7. Changes and opportunity costs

### LP-D109: add
Evidence: GGA cells 23, 27; data/deep_path.json D109

Prior coverage: D034/D035 visual geometry and segmentation; D068 world models later; no active dedicated kinematics/filtering scope

Scope: Complete relevant native kinematics, rotation and filtering problems; derive 2D displacement, velocity, acceleration and frame transformations; estimate motion from noisy time-stamped observations and predict to actual action time with a simple filter. Compare raw finite differences and filtered estimates under observation noise and delay. Use native activities once; no full robotics or 3D control specialization. Exact authenticated activity membership is unresolved.

Benefit: Delay-aware explicit state estimation and low-cost predictive baselines

Opportunity cost: Eight observed native coding problems; scope relevant subset, no robotics survey.

### LP-D034: expand
Evidence: GGA cell 14 Scene.signature/distance/ink_match/_blobs; cell 12 content_box, QwenAgent._update_crop and Compiler.pix; ARC payload src/arcforge/arc_code/observation.py components/diff_grids/compare_translation.

Prior coverage: math, intuition and coding problems

Scope: math, intuition and coding problems Transfer the native material to screenshot perception: derive normalized histogram total-variation distance, thresholding and 4/8-connected components, bounding boxes/centroids and crop-to-screen affine coordinate maps. Test translation-invariant histogram collisions, background animation, crop misidentification and pixel-rounding boundaries on synthetic images. Use D035 and already completed native work instead of duplicating it; these are transfer checks, not a separate mandatory vision project.

Benefit: Robust low-latency perception and grounding, with counterexamples.

Opportunity cost: Short synthetic transfer after native work.

### LP-D056: expand
Evidence: Pinned ARC-Forge rl_loss.py:213–246,295–319; SPEC.md:7–72; as-run C2/D3 configs and prepare_rl.py/train_rl_service.py; COMPETITION_NOTEBOOK_AUDIT.md.

Prior coverage: Learn native policy gradient/importance ratios, PPO clipping, GRPO and Dr. GRPO, reward and credit assignment, KL/entropy, sequence/token normalization, masking tool/user tokens and on/off-policy rollout issues. Derive group advantages with and without standardization; implement a tiny masked verifier-reward policy update, test equal rewards and failed rollouts, and compare SFT/no-RL with RL on matched held-out inputs. Study reward shaping and judge bias separately. Use the 62-step RL Fine-Tuning for LLMs Learning Path as an alternative or targeted supplement for missing competencies after checking exact activity identity; do not duplicate native exercises. No full-scale rollout training.

Scope: Learn native policy gradient/importance ratios, PPO clipping, GRPO and Dr. GRPO, reward and credit assignment, KL/entropy, sequence/token normalization, masking tool/user tokens and on/off-policy rollout issues. Derive group advantages with and without standardization; implement a tiny masked verifier-reward policy update, test equal rewards and failed rollouts, and compare SFT/no-RL with RL on matched held-out inputs. Study reward shaping and judge bias separately. Use the 62-step RL Fine-Tuning for LLMs Learning Path as an alternative or targeted supplement for missing competencies after checking exact activity identity; do not duplicate native exercises. No full-scale rollout training. For exact ARC-Forge MIS, derive A_i=R_i-mean_g R, prompt coefficient A_i/(H*T_g), restricted-softmax log probabilities on recorded top-p/top-k support, detached r=exp(logpi-logmu), two-sided indicator 0.2<=r<=5, and loss -sum(coef*stopgrad(r*mask)*logpi). Compare PPO clipping, GRPO normalization, sequence versus prompt reduction, and truncated-IS bias/variance; implement CPU-sized cases for equal rewards, support mismatch, boundary masking for both signs, stale behavior versions and generated-token-only accounting. Derive the gradient and verify it with autograd; compare exact-support and full-vocabulary ratios. Use Deep-ML Math Ordinary vs Weighted Importance Sampling (0639), Dr. GRPO and RLOO Are the Same Advantage Up to G/(G-1) (0294), and native RL exercises only where not already mastered. No mandatory large training or repeated 62-step path.

Benefit: Independent implementation and scientific comparison of the real optimizer.

Opportunity cost: Tiny CPU tensors and toy policy; native exercises first.

### LP-ARCFORGE-SYSTEM: expand
Evidence: Original arc-code-hs110-click upload, SHA-256 0bf6405ffacfcf1fb9ffe2d37177042cdcc246c38b1d35f8f20c5065f8ce2dc2; pinned C2/D3 lists, C1 selection, paper §14.2/App C.3.

Prior coverage: Trace exact source/assets, program synthesis and test verification, observation–act loop, workspace/reviewer memory, reward/trajectory masks, compression/distillation, speculative serving and evaluation. Compare ARC2 r4 vs ARC3 v8 actual configs; AF3 is a separate framework. Reconstruct a small end-to-end toy workflow with isolated train/eval and matched inference budget; select one improvement and design an ablation. Do not copy public-game-specific information into held-out evaluation or infer ARC4 specifications.

Scope: Trace exact source/assets, program synthesis and test verification, observation–act loop, workspace/reviewer memory, reward/trajectory masks, compression/distillation, speculative serving and evaluation. Compare ARC2 r4 vs ARC3 v8 actual configs; AF3 is a separate framework. Reconstruct a small end-to-end toy workflow with isolated train/eval and matched inference budget; select one improvement and design an ablation. Do not copy public-game-specific information into held-out evaluation or infer ARC4 specifications. Audit the attached V35 notebook cells 0–6 and its verified 539-file payload using the source map in COMPETITION_NOTEBOOK_AUDIT.md; distinguish V35 QAD-only from V40 late RL. Trace exact act/receipt/observation/workspace/reviewer/compaction and official scoring boundaries. Reproduce a small legal-interface event ledger and verify per-session isolation, action scoring, state recovery and resource accounting. Read the C2/D3 train and holdout lists, Appendix C.3 and the contamination analysis; separate exact task-ID disjointness, parent/family overlap, public-game/snapshot reuse, unknown pretraining and hidden evaluation. Design a family/game-disjoint development split and paired evaluation with fixed budget; never treat public-evaluation-derived training as clean held-out generalization.

Benefit: Reproducibility, legal isolation and trustworthy causal experiments.

Opportunity cost: Source synthesis and small ledger fixture, no reproduction of 110 concurrent sessions.

### LP-GGA-SYSTEM: add
Evidence: Original GGA cells 12,14–18,21,23–27,30; official https://generalistgaming.org/benchmark/

Prior coverage: CP-02/06 abstract timing and fallback; CP-03/04 exploration/memory; D070/D077/D068 known/learned dynamics; absent integrated delayed action compilation and explicit predictive planning study

Scope: Trace the active dispatch → start step → QwenAgent actor/background coach → parser/compiler → timed action path and distinguish unused pickers and sample-only solvers. Derive observation/action delay alignment, finite-horizon receding-horizon control, Bellman lattice recurrence, resource-constrained subset DP with dominance, and expectimax from the four sample solvers without copying game-specific constants into general evaluation. Implement a small synthetic moving-target or grid control environment with timestamped observations, delayed action programs, safe interruption, state-estimation and resource costs; compare immediate reactive, open-loop timed and receding-horizon policies with equal budgets. Test delayed attribution, false motion/no-op, stale or prior-game coach messages, crop maps and legal-action fallback. Reuse CP-02/03/04/06 and D034/D109/D070/D077/D068, not duplicate their exercises. Log score, action age, latency p50/p95, invalid actions and resource use; use independent unseen rule families and repeated seeds, not public solver gains as generalization evidence. No hidden-game inference, game-source access or full-model training.

Benefit: Connect first-principles perception, state estimation and control with competitive real-time engineering

Opportunity cost: One bounded integration exercise, not a second general curriculum or sample-solver reproduction.

### LP-GGA-PRACTICE: expand
Evidence: GGA cells 12 QwenAgent._new_game/_step, 18 Agent._new_game, 21 dispatch, 30 final Agent; official benchmark/FAQ.

Prior coverage: Use only official practice data and permitted interface. Execute one agent across all four public games in order with persistent memory and no network; report per-game normalized scores, mean, deadline misses and peak GPU memory. Compare with same-budget no-memory baseline; no hidden-data claims. Extend the earlier one-game baseline; use the same permitted action interface and actual rule-defined timing, rather than treating the synthetic 50-ms exercise as a competition requirement.

Scope: Use only official practice data and permitted interface. Execute one agent across all four public games in order with persistent memory and no network; report per-game normalized scores, mean, deadline misses and peak GPU memory. Compare with same-budget no-memory baseline; no hidden-data claims. Extend the earlier one-game baseline; use the same permitted action interface and actual rule-defined timing, rather than treating the synthetic 50-ms exercise as a competition requirement. Report the game-ID-dispatched sample specialists only as an optional public-practice comparator, not evidence of hidden-game ability. Evaluate the same general agent with and without allowed persistent memory on disjoint practice variants, isolate per-game episodic reset from cross-game reusable knowledge, freeze policy/tuning before evaluation and repeat matched seeds/order. Log actual action activation and observation times, completed/interrupted timed programs, coach staleness and matched compute budget; report uncertainty and negative results. Never infer private rank from sample-game scores.

Benefit: Measure generalization rather than public-game specialization.

Opportunity cost: Extend existing practice, no new bank activity.

## 8. Limitations and acceptance

- All uploaded cells read and statically parsed (writefile magic stripped); all 539 embedded files decoded, inventoried and hash-prefix checked, all embedded Python/JSON parsed. Key active mechanisms traced; not a formal line-by-line semantic proof of every historical prompt/config/module or external binary.
- Mounted model weights, actual external model config files, SGLang runtime archives, competition harness/gateway packages, training tensor datasets/ledgers and private games unavailable. No actual GPU execution, fresh game rollouts, or verification of 0.360 score. No unverified model parameter count inferred from differing source comments.
- Provider repository snapshot: 112 concepts and 1853 inventory observations (including historical/overlapping entries); full authenticated activities and deduplication unavailable. No new ungrounded provider item IDs.
- No ARC-AGI-4 specifications found on official site as of 2026-12-04; no assumed format. GGA official benchmark states 32 games; competition-specific split claims in notebook are author-reported, not independent Kaggle result verification.
- Training-data card could not be retrieved; run-record lists and author report establish limited contamination boundaries, not full sample-level lineage, hidden independence proof or competition-rule judgment.

Final candidate 182 leaves: {"Zulearn":80,"TensorTonic":19,"Deep-ML":83}, bank 36. All 180 baseline identities and bank preserved; no removals, existing ordering unchanged, four scope expansions revision-keyed without erasing prior progress. Exactly two existing pages, no UI changes. Regression checks validate prior order and identities, unchanged bank, count, updated completion keys, deterministic MIS/budget math and crop endpoint fixture. Native/browser/production acceptance status is recorded by the established GitHub Actions runs, not asserted in advance.
