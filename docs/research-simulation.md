# Research simulation preview 0.1
Research extension to AutoNote SLM 0.6.0, independent of the fixed 66-encounter clinical regression dataset.

## Purpose and boundary
Generate fictional, reproducible case trajectories and prospective research hypotheses for 15 serious clinical problems. This is a scenario generator and protocol ideation tool, not a calibrated mechanistic simulator, causal inference system, medical device, or treatment recommender. No real patients, PHI, clinical orders, drug dosing for experimental strategies, efficacy estimates or cure claims. The background sources are linked for research orientation; precise recommendation mapping, primary study extraction, independent review and quantitative bounds are pending. All sampled metric values use explicit author-designed illustrative ranges. No survival or event probabilities are modeled. Stable metric does not mean remission. Deterioration does not establish progression. Early observation stop does not mean death. An acute deterioration milestone represents reassessment, not a recommendation to wait until that scheduled date.

## Cohorts
PDAC, GBM, HTN, MDS, KTX, HNSCC, RCC, RESP, STROKE, MEL, CTD, IEM, GEN, BONE, UI. RCC begins stage III M0; suspected distant recurrence must be confirmed before stage IV. Distinguish HSCT graft failure, poor graft function, relapse and GVHD. Representative rare conditions chosen for this preview: anti-MDA5 dermatomyositis/RP-ILD, propionic acidemia, vascular Ehlers-Danlos syndrome. UI is urgency-predominant, not all incontinence subtypes. Disease stages and dates are fictional. The engine does not autonomously establish diagnoses or document administration.

## Workflow
Catalog -> seeded scenario metric bands -> dated events -> deterministic AN SLM formatter -> structured JSON / text -> hypothesis registry (two proposed study questions per cohort) -> independent evidence and protocol review. Generated scenarios are not used as experimental outcome data and interventions have no causal link to the sampled values. No ranking by synthetic outcomes. No automated treatment optimization.

## App / Chat / CLI
Serve the repository locally with `python3 -m http.server 8000`. In Research simulation laboratory select cohort, trajectory and seed. Generate notes, structured case or targets. Chat commands are conventions; ask ChatGPT to execute/inspect the repository code rather than presume native slash commands.

```text
//AN RESEARCH
//AN SIMULATE PDAC SEED 20261130 TRAJECTORY fluctuation
//AN TARGETS GBM
//AN RESEARCH BATCH
```

Dispatcher payload: {synthetic:true,catalog,cohort:'PDAC',seed:20261130,trajectory:'fluctuation'}. Batch count 1–10 per cohort. Trajectories: stable-metric, deterioration, fluctuation, early-stop. Full case contains 8 milestones from 11/30/26 to 11/30/28; early stop has 3. Schedule is deliberately simple and not disease-specific; acute conditions need real-time assessment, and longitudinal horizons may be inappropriate for individual clinical courses. No live EHR, API or autonomous literature search.

```sh
node --test
node scripts/research-simulation.mjs PDAC
node scripts/research-simulation.mjs GBM targets
node scripts/research-simulation.mjs
```

GitHub workflow tests all 15 cohorts x four trajectory types and emits a batch of 15 cases as a downloadable JSON artifact. Existing regression workflow remains unchanged.

## Research development gates
1. Search literature and trial registries; map each claim and numeric distribution to original verified sources, study populations and dates.
2. Establish phenotype definitions, diagnostic reference standards, eligibility, clinical state transitions, competing risks and censoring.
3. Define comparator and measurable endpoints. Study design, sample size, equipoise, prespecified statistical plan, patient input and independent safety oversight.
4. Fit and externally validate quantitative models on appropriately governed empirical data. Sensitivity analyses and uncertainty propagation. Do not validate on synthetic data alone.
5. Independent specialist review, research ethics, IRB/regulatory approvals as appropriate, trial registration and prospective evaluation. No clinical use or experimental treatment assignment based on this prototype.

## Paired clinical histories v0.3

30 authored patients, two distinct phenotypes per category, 24-month administrative horizon. Terminal deaths end clinical observations. A separate curated library is not a sampled metric trajectory. Run `node scripts/paired-research.mjs` to export all cases and draft notes, or pass a patient ID to export a single case. Use the app paired-case selector or `//AN RESEARCH CASE AN-R-PDAC-001` in Chat as a convention. No efficacy inference from these histories.

## Case-linked oncology evidence

[Four longitudinal evidence maps and PICOT extractions](paired-oncology-evidence.md) accompany [eight structured research targets](../cases/research/paired-oncology-targets-v0.1.json). Independent specialty review is pending.
