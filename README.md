# Autonote-slm
MedSurg EHR AI Auto drafting smart templates coded for succintness

Version 0.1.0 — synthetic-only browser prototype. Serve the repository root with `python3 -m http.server 8000` and open localhost:8000. Run `node --test` (Node 20+).
The formatter accepts manually entered sections and produces plain text. No SLM inference, OCR, coding validation, encryption, persistence or external model calls are implemented. The synthetic flag is not a PHI detector. Do not enter real patient information.
See AGENTS.md and engine/slm-instructions.md. Future modules: structured labs/imaging, MDM validation, model adapter, privacy architecture and EHR integration. Rules reconstructed from project context require owner review against the full historical specification.
