# Synthetic clinical cases — dataset v0.1

Five fictional educational encounters for Agent PCP Office Autonotes. These examples are explicitly synthetic and are not actual patient records or externally clinically validated cases. Clinician review is required before any clinical use.

Created: **2026-11-30**. This dataset revision is independent of the application's version 0.6.0.

## Case index

| Case file | Specialty | Scenario | Case-report source IDs |
|---|---|---|---|
| [AN-SYN-CARD-001](AN-SYN-CARD-001.txt) | Cardiology | probable Takotsubo syndrome | C1, C2, C3, C4, C5 |
| [AN-SYN-PULM-002](AN-SYN-PULM-002.txt) | Pulmonology | acute pulmonary embolism with RV dysfunction | P1, P2, P3, P4, P5 |
| [AN-SYN-NEURO-003](AN-SYN-NEURO-003.txt) | Neurology | Guillain-Barre syndrome | N1, N2, N3, N4, N5 |
| [AN-SYN-ENDO-004](AN-SYN-ENDO-004.txt) | Endocrinology | primary adrenal insufficiency with adrenal crisis | E1, E2, E3, E4, E5 |
| [AN-SYN-GI-005](AN-SYN-GI-005.txt) | Gastroenterology | acute biliary pancreatitis | G1, G2, G3, G4, G5 |

## Complete records and provenance

- [AN_SLM_Synthetic_Cases_2026-11-30_v0.1.txt](AN_SLM_Synthetic_Cases_2026-11-30_v0.1.txt): complete plain-text case collection, numerical provenance, source references and limitations.
- [AN_SLM_Synthetic_Case_Ledger_2026-11-30_v0.1.json](AN_SLM_Synthetic_Case_Ledger_2026-11-30_v0.1.json): machine-readable notes, generated values, source observations, sampling bounds, conversions, exclusions and citations.
- Each individual case file adds a synthetic-use header to the corresponding unchanged note in the ledger.

The combined TXT and JSON files are preserved byte-for-byte from the generated deliverables. The JSON is a research and provenance ledger; it is not an input fixture validated against `schemas/clinical-note.schema.json` or automatically imported by the application.

## Generation and interpretation

Each case draws on **five distinct published case-report articles**, for **25 articles** across the five specialties. Five supplemental management references are listed separately and are not counted as source case reports.

The dataset records **32 bounded randomized parameters**, generated in ledger order with Python `random.Random(20261130)`, plus **one derived lipase concentration**. The ledger retains the exact sampling procedure and source-unit handling. All randomized values were checked against their declared sampling and published bounds, and the seed reproduces them.

The bounds are observed minima and maxima from selected reports, not normal reference intervals, population distributions or validated joint patient-data models. Some measurements use fewer than five comparable source observations. Narrower sampling intervals were selected to keep the constructed scenarios coherent. Ages, history, symptoms, examination findings and qualitative investigations are invented; their construction is identified in the ledger.

These examples have not undergone external clinical validation. No actual clinician signature, elapsed visit time or billing CPT is supplied. Preserve the synthetic labels, units, source attribution and limitations when reusing the cases.
