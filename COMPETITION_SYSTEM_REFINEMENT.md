# Competition system–driven refinement (partial audit, 2026-12-04)

Baseline eb169ed88b143ce959bda2d942c45692535e4e8a. ARC-Forge 307a50ac9112dbdac0c7ac1e27d3d26df4f4f388; AF3 a1836decb836cd52cf2b27f5022f6838cee75df3.

## Source identity and mechanism evidence

Uploaded Library names arc-code-hs110-click.ipynb (759046 bytes) and gga-lb-0-360.ipynb (251695 bytes); both direct reads and raw recovery denied. Repository-original v35 submission 57678190, Kaggle version 362591255, Git blob 2b59f0d8290f9126475fe43d4fb59849fa3dc770, and V40 57846476 version 364285204 blob 1ebc90e23a4d02e045e786f848f5ee888cc81afc fetched. Both contain seven cells (zero-based): 0 build, 1 manifest/payload, 2–5 staging/preload/serving definitions, 6 actual launcher. No byte equivalence claim. GGA official FAQ/rules establish real-time play, persistent memory, mean normalized score over 32 games, not notebook architecture. ARC4 specs unknown.

ARC2 uses execution-based synthesis and checking through patched Codex CLI; ARC3 uses act interface, game workspace, official gateway, single session per game and idle reviewers after stalls. V40 adds cards and weight switch after 21600 s. Qwen3.8-Flash-Next expert saliency/prune 512→320 per layer, INT3 GPTQ with replay Hessians, QAD R reverse KL on student trajectories with teacher top-32 plus tail mass; optional RL deltas. DFlash eight-layer drafter width 4, SGLang, NVFP4 KV on ARC3; ARC2 four L4 GPUs/128 sessions, ARC3 one RTX PRO 6000/110 sessions. Two 8-B200 nodes across training stages. See pinned README, training/README.md A–F and agi3/README.md.

ARC2 r4: 90 tasks, 24×24 rollouts, all-tests reward, 40k output/64k context, LoRA rank 8 alpha 16, lr 1e-4, selected step 30. ARC3 v8: 235 seeds across 18 games, 16×16, dense full fine-tune, lr 3e-6, first-window stop, clear reward or note judge, selected step 20. Both resolved configs algo=mis, prompt loss reduction; training README describes r4 as Dr.GRPO. Do not describe v8 as LoRA or equate all objectives. AF3 sample_processor.py lines 252–265 centers trainable-only reward; 358–379 masks completion tokens and applies token advantages; separate framework, no assertion ARC-Forge uses exact AF3 code. These records establish deployment, not isolated gain.

Existing search/synthesis LP-ALG-SEARCH, LP-ALG-SYN, CP-01; perception D033/D035/D066; planning D068/CP-03; memory D036/D061/CP-04; tool harness D059/LP-TT-REACT; evaluation D057/CP-05; latency/offline D082/D083/CP-02/06 remain active. No generic additions justified. No GGA notebook-specific changes without evidence.

## Changes

### LP-D049 — restore
Evidence: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/README.md; agi3/README.md; training/README.md A5

Prior coverage: Hybrid architecture specialization deferred; D048 and inference engineering retain context and memory basics.

Gap: D048 and D083 do not establish hybrid state and routing trade-offs.

Scope: Derive dense attention compute/memory scaling and contrast sparse/sliding attention and recurrent state; study gated recurrent/attention and MoE routing concepts where available. Implement or compare one bounded-context method against dense attention on equal inputs; test state reset and memory/quality trade-offs. Do not exhaust unrelated architectures.

Expected benefit: D048 and D083 do not establish hybrid state and routing trade-offs.

Opportunity cost: One representative comparison; no custom architecture/kernel port.

### LP-D041 — add
Evidence: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/README.md A2–A5/B1–B6

Prior coverage: D054 PEFT and D085 quantization; D041 absent

Gap: Pruning and student-trajectory reverse KL

Scope: Complete relevant native math, intuition and coding problems; derive teacher/student cross-entropy, forward and reverse KL, temperature and pruning trade-offs. Use native Math → On-Policy Distillation: Reverse KL from Many Teachers (catalogue item 0621) if not already covered. Explain student-distribution shift and teacher top-k plus tail mass; compare a small teacher/student model at matched evaluation inputs before and after pruning. No large-scale training.

Expected benefit: Understand and recover compression quality

Opportunity cost: Small model only.

### LP-D056 — restore
Evidence: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/README.md C2/D3; training/run_records/C2/config/config.json; training/run_records/D3/config/config.json; https://github.com/ycchen-tw/agent-factory-3/blob/a1836decb836cd52cf2b27f5022f6838cee75df3/src/agent_factory_3/trainer/sample_processor.py

Prior coverage: Verifier-based LLM RL/GRPO deferred until evidence that the competitive agent needs learned verifier rewards.

Gap: Classical RL/PPO/PEFT lack token-level group-relative training, exact behavior logprobs and tool masks; verifier and judge rewards are deployed.

Scope: Learn native policy gradient/importance ratios, PPO clipping, GRPO and Dr. GRPO, reward and credit assignment, KL/entropy, sequence/token normalization, masking tool/user tokens and on/off-policy rollout issues. Derive group advantages with and without standardization; implement a tiny masked verifier-reward policy update, test equal rewards and failed rollouts, and compare SFT/no-RL with RL on matched held-out inputs. Study reward shaping and judge bias separately. Use the 62-step RL Fine-Tuning for LLMs Learning Path as an alternative or targeted supplement for missing competencies after checking exact activity identity; do not duplicate native exercises. No full-scale rollout training.

Expected benefit: Classical RL/PPO/PEFT lack token-level group-relative training, exact behavior logprobs and tool masks; verifier and judge rewards are deployed.

Opportunity cost: D056 77 observed occurrences; PATH-09 62 historical steps, overlap unresolved; avoid redundant work.

### LP-D084 — restore
Evidence: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/README.md; training/README.md E1–E6; agi3/README.md

Prior coverage: Speculative decoding specialized work is deferred until profiling demonstrates decoding bottleneck; retain KV cache, quantization and roofline.

Gap: KV cache and quantization omit a directly deployed decoding mechanism.

Scope: Derive draft/target acceptance and correction for ordinary speculative sampling, expected accepted tokens and latency break-even. Implement a small reference-correct speculative decoder or native project; test distribution/equivalence and rejection cases. Distinguish DFlash block drafting/target verification from ordinary sampling; measure throughput and memory at matched quality/workload. No custom DFlash training or kernel port.

Expected benefit: KV cache and quantization omit a directly deployed decoding mechanism.

Opportunity cost: 11 observed occurrences; bounded native experiment.

### LP-D085 — expand
Evidence: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/training/README.md A4/B5; agi3/README.md

Prior coverage: quantization error and memory/latency trade-offs (math and problems)

Gap: Hessian calibration, weight vs KV precision, practical memory accounting

Scope: Derive uniform/groupwise quantization error, scale/zero point and bit budgets; compare INT3/INT4/INT8/FP8 and KV vs weight quantization conceptually. Study Hessian-weighted reconstruction (GPTQ) and quantization-aware recovery via D041. Implement a small groupwise quantizer and compare quality, peak memory and measured speed at matched inputs; distinguish theoretical bits from runtime bytes. No custom INT3 kernel required.

Expected benefit: Compare compression under matched quality and resources

Opportunity cost: Small tensor/model only.

### LP-ARCFORGE-SYSTEM — add
Evidence: https://github.com/ycchen-tw/ARC-Forge-2026/blob/307a50ac9112dbdac0c7ac1e27d3d26df4f4f388/README.md; https://github.com/ycchen-tw/agent-factory-3/blob/a1836decb836cd52cf2b27f5022f6838cee75df3/README.md

Prior coverage: Prior winner reading, ReAct, CP-01–06

Gap: Connect actual training and runtime lineage

Scope: Trace exact source/assets, program synthesis and test verification, observation–act loop, workspace/reviewer memory, reward/trajectory masks, compression/distillation, speculative serving and evaluation. Compare ARC2 r4 vs ARC3 v8 actual configs; AF3 is a separate framework. Reconstruct a small end-to-end toy workflow with isolated train/eval and matched inference budget; select one improvement and design an ablation. Do not copy public-game-specific information into held-out evaluation or infer ARC4 specifications.

Expected benefit: Scientific redesign and ablation

Opportunity cost: Selected source reading and toy experiment.

## Limitations

- Both uploaded notebooks identified but reads and raw recovery denied. Public ARC originals v35/v40 fetched and cell inventory inspected; uploaded byte equivalence unverified. GGA 0.360 notebook exact version/source unavailable; no notebook-specific mechanism asserted.
- ARC4 official specifications unverified; no prediction of format.
- Dated provider inventory; authenticated native membership and 62-step PATH-09 internal steps unverified; no exhaustive deduplication claim.
- No independent training replay or isolated causal component gain established. Large-scale B200 training is not a learner requirement.
- Partial ARC-supported refinement only, not comprehensive audit of all 660 carried files or GGA.

Counts {"Zulearn":79,"TensorTonic":19,"Deep-ML":82}; total 180; bank 36. All previous active IDs retained, bank unchanged. Broadened/restored scopes use revision-specific keys; historical progress untouched. No specialist distributed training, architecture survey, custom kernels or compulsory redundant PATH-09. No changes to two-page UI.
