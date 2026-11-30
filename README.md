# Autonote-slm
MedSurg EHR AI Auto drafting smart templates coded for succintness.

Version 0.2.0 — synthetic-only, dependency-free browser prototype.
Run `python3 -m http.server 8000` at the root and open localhost:8000. Load the synthetic example or manually enter sections and optional structured JSON. Format and copy the draft. Run `node --test` with Node 20+.
Modules: engine/common.mjs (validation), laboratory.mjs, imaging.mjs, testing.mjs (chronology), formatter.mjs (note output). Schema: schemas/clinical-note.schema.json; example: cases/synthetic/structured.json. Structured fields are runtime-validated by the modules; the JSON schema is an interchange guide, not a separately executed schema validator.
No AI inference, OCR, CPT validation, actual ICD-10 lookup, encryption, persistence or external model calls. The synthetic flag is not a PHI detector. Never enter real patient data. No clinical deployment or HIPAA compliance claimed. Free text is not clinically validated; flags derive only from explicitly supplied intervals, which must match the reported units and context. Same-date specimen panels remain separate. A1c/lipid adjacency is within panels; no automatic specimen merging. See AGENTS.md and engine/slm-instructions.md. Reconstructed instructions require comparison against full historical specification.
