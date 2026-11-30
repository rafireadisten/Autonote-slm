# Synthetic clinical regression preview 0.1

Application release remains 0.6.0; dataset v0.2. This is a deterministic test harness for the fixed public synthetic records, not a validated clinical reasoning model or production EHR. No real patient information.

## Framework

```text
cases/synthetic/longitudinal-v0.2/ (five patient records)
    -> engine/clinical-regression.mjs (parse, manifest, anchor and trend checks)
    -> engine/clinical-commands.mjs (as-of selection, exact source citation checks)
    -> engine/commands.mjs (shared dispatcher)
    -> app/clinical-regression.mjs (browser)
    -> scripts/clinical-regression.mjs (Node CLI)
    -> tests/clinical-regression.test.mjs (including negative controls)
    -> .github/workflows/clinical-regression.yml (CI + JSON report artifact)
```

The manifest fixes IDs and dates, including same-day encounter order. Curated textual anchors check selected disease states, safety wording and medication transitions; numeric series check exact values and units. These are regression contracts, not independent medical gold standards. Exact source quotes do not prove semantic entailment; dates embedded in free text are only checked for explicit mm/dd/yy dates. The GI E10 later culture result has unknown report time; evidence claims from potentially retrospective sections are blocked at E10. No general medication state machine, medical inference, semantic hallucination detector, ICD-10 accuracy verification or inpatient coding. No software workflow validates all clinical treatment decisions.

## App

From the repository root run `python3 -m http.server 8000`; open http://localhost:8000/. In **Clinical regression laboratory**, click **Run clinical regression**, choose patient and cutoff, choose a metric, or enter synthetic source-claim JSON. **Show coding / command framework** displays the available commands. The existing **Synthetic development tools** section runs the office/outpatient //EM prototype. The app fetches only the bundled synthetic text records for the clinical regression laboratory. No live EHR, API, ChatGPT connection or public app hosting is configured by this change.

## CLI and GitHub

```sh
node --test
node --test tests/clinical-regression.test.mjs
node scripts/clinical-regression.mjs
```

The script emits a JSON report and exits nonzero on failure. The separate GitHub Actions workflow runs on push, PR or manual dispatch (when present on the default branch). The existing software test workflow remains intact. An Actions failure is not automatically a branch-protection gate.

## Chat command contract

The browser and Node code call the shared JavaScript dispatcher. In ChatGPT, commands are conversation conventions, not built-in executable slash commands or a deployed connector. Ask the assistant to use the repository and run/inspect the appropriate command. Actual execution requires access to a runtime/repository tools; do not claim a result from a simulated chat response.

```text
//AN REGRESSION
//AN LONG AN-SYN-CARD-001 THROUGH E06
//AN TREND AN-SYN-CARD-001 LVEF THROUGH E06
//AN EVIDENCE AN-SYN-CARD-001 THROUGH E01
//AN FRAMEWORK
//EM
```

Programmatic example (from repository root, Node ESM):
```js
import {readFile} from 'node:fs/promises';
import {loadCorpus} from './engine/clinical-commands.mjs';
import {dispatch} from './engine/commands.mjs';
const corpus = await loadCorpus(url => readFile(url,'utf8'));
const result = dispatch('//AN TREND', {
  synthetic:true, corpus, patient:'AN-SYN-CARD-001',
  through:'AN-SYN-CARD-001-E06', metric:'LVEF'
});
console.log(result);
```

Expected trend values: 40, 48, 58, 62 percent. Supported metrics: CARD LVEF; PULM PASP; NEURO FVC and GBS disability score; ENDO Na and K; GI total bilirubin. Evidence input is an array of exact quote objects, e.g. `[{"encounterId":"AN-SYN-CARD-001-E01","section":"Relevant testing data","quote":"LVEF 40%"}]`.

## E/M coding framework (existing, separate)

Office/outpatient only: clinician-classified problems, data and risk with evidence and attestation; two of three establish a candidate MDM level. New versus established patient determines candidate CPT. Time is recorded separately and does not select a CPT. Do not apply office codes to inpatient, ED, ICU, procedures or discharge services. No billing claim is generated from any of the 66 notes. Current code year, payer rules, medical necessity and clinician review remain required. ICD-10 validation is syntax only.
