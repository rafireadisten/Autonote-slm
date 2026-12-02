# Autonote-slm
MedSurg EHR AI Auto drafting smart templates coded for succintness.

Version 0.6.0 — synthetic development foundation. Run `python3 -m http.server 8000` at root; open localhost:8000. Run `node --test` (Node 20+).
See docs/architecture.md for scope and production gates. v0.3 command dispatch and generalized topic adapters; v0.4 clinician-attested MDM aggregation; v0.5 synthetic AES-GCM and optional obfuscation; v0.6 in-memory case revisions, review and preliminary DocumentReference export. No trained model, OCR, EHR connection, clinical approval or HIPAA compliance. Do not enter real patient data. ICD-10 syntax only; clinical codes not verified. The synthetic flag is not a PHI detector. Schema is an interchange guide, not an exhaustive runtime validator.

## Synthetic case collections

[Five literature-based synthetic cases — dataset v0.1, 2026-11-30](cases/synthetic/literature-based-2026-11-30/README.md): cardiology, pulmonology, neurology, endocrinology and gastroenterology, with individual notes, a combined collection and a source-provenance ledger. Educational examples; not externally clinically validated.

[Three-year longitudinal synthetic encounter library — dataset v0.2](cases/synthetic/longitudinal-v0.2/README.md): 66 milestone AN SLM drafts across five fictional patients, 2026–2029.

## Clinical regression preview

[Framework and app/chat commands](docs/clinical-regression.md). Run `node scripts/clinical-regression.mjs` or use the Clinical regression laboratory in the local browser app. Separate [clinical regression workflow](.github/workflows/clinical-regression.yml) checks the fixed 66-encounter synthetic dataset. Clinical validation remains pending.

## Research simulation preview 0.1

[Research simulation framework](docs/research-simulation.md): 15 disease cohorts, reproducible illustrative scenarios and 30 proposed diagnostic/treatment study questions. Use local app or Node CLI. Not calibrated or clinically validated; no predicted efficacy or cure claims.

Paired clinical histories v0.3: 30 distinct authored cases, 15 tracks, 24 months with terminal-event censoring. See [dataset](cases/research/paired-cases-v0.3.json) and the Research simulation laboratory. No validated prognosis or efficacy.

## PDAC literature bibliography

[Published PDAC cases, 2025–2026](research/pdac/bibliography-2025-2026/README.md): 173 confirmed case-report/vignette or small-series articles, with source links and access/date notes. Includes separate related-variant and unresolved candidate appendices and a 1,147-record screening audit. HTML, TXT and RIS exports, with the complete JSON audit stored in lossless parts; search cutoff 12/01/26. Research references for case matching and hypothesis generation; no clinical efficacy validation.
