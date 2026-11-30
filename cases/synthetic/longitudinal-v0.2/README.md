# Three-year longitudinal synthetic encounter library — dataset v0.2

**Synthetic educational data only. Not actual patient records. External clinical and coding validation pending.**

Simulation dates: 2026-11-30 through 2029-11-30. 5 persistent synthetic patients; 66 dated milestone encounter drafts. Dataset version is independent of the application release (0.6.0).

| Specialty | Patient record | Encounters |
|---|---|---:|
| Cardiology | [AN-SYN-CARD-001](AN-SYN-CARD-001_3Y_AN_SLM.txt) | 13 |
| Pulmonology | [AN-SYN-PULM-002](AN-SYN-PULM-002_3Y_AN_SLM.txt) | 13 |
| Neurology | [AN-SYN-NEURO-003](AN-SYN-NEURO-003_3Y_AN_SLM.txt) | 13 |
| Endocrinology | [AN-SYN-ENDO-004](AN-SYN-ENDO-004_3Y_AN_SLM.txt) | 12 |
| Gastroenterology | [AN-SYN-GI-005](AN-SYN-GI-005_3Y_AN_SLM.txt) | 15 |

[Combined 66-note record](AN_SLM_Three_Year_Milestone_Notes_v0.2.txt).

The [v0.1 baseline cases and original literature provenance ledger](../literature-based-2026-11-30/README.md) remain intact. Later milestones are clinically constructed, not newly literature-bounded randomized samples or estimates of epidemiologic probabilities. Each record contains setting, date, persistent patient and encounter IDs, testing, assessments, and proposed plans. Missing ROS, examination, time and billing support are not fabricated. The notes are format simulations; no clinical approval, actual encounter or CPT claim is represented.

Local artifact checks: 66 unique encounter IDs, ordered dates, required sections, and full 36-month coverage for each patient. This is a text dataset, not a schema-validated application input, implemented longitudinal engine, or audio collection. No application code changes.
