# Four oncology histories | research extension

Draft for specialist review · 12/02/26

The four case clocks start at fictional presentation. Trial clocks start at enrollment or randomization. The studies below inform questions and treatment pathways. Only the published studies contribute empirical outcomes. Case deaths close observation at months 21 and 15.

Targeted review of primary reports, selected pivotal comparators, mechanistic studies, US FDA decisions and ClinicalTrials.gov records. Registry status and posted dates were extracted on 12/02/26. Recruitment is study-wide and eligibility requires contemporaneous protocol review. This is a targeted evidence selection, with independent extraction and specialty review pending.

The companion [JSON](../cases/research/paired-oncology-targets-v0.1.json) joins the existing paired-case IDs and retains the field names returned by the engine’s researchTargets function. The eight proposals are available as targets in this companion file. The simulator continues to read its existing 15-cohort input.

## AN-R-PDAC-001 · Metastatic KRAS G12D PDAC

| Month | Fictional history | Evidence and decision at that point |
|---:|---|---|
| 0 | Bilirubin 5.8 mg/dL, 3.8 cm pancreatic head mass; biopsy-confirmed liver metastases | Decompress obstruction, assess cholangitis and stage/obtain tumor profiling. Bilirubin 5.8 limits extrapolation from fit trial cohorts. [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |
| 1 | Biliary decompression; bilirubin 1.3; systemic chemotherapy started | With bilirubin 1.3, assess performance and hepatic function. Fit-patient options include FOLFIRINOX, NALIRIFOX or gemcitabine/nab-paclitaxel. The regimen in the case is unspecified. [Wainberg 2023 · NAPOLI 3](https://pubmed.ncbi.nlm.nih.gov/37708904/) · [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |
| 6 | Partial radiographic response; sensory neuropathy | Measure RECIST response and sensory neuropathy separately. Review cumulative neurotoxicity and function before continuing an intensive regimen. [Wainberg 2023 · NAPOLI 3](https://pubmed.ncbi.nlm.nih.gov/37708904/) · [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |
| 12 | New hepatic lesions; chemotherapy resistance | New liver lesions establish the recorded progression. Review prior drugs and current fitness for daraxonrasib, alternative chemotherapy or G12D-selective trial screening. Chemotherapy resistance cannot establish resistance to a RAS inhibitor. [O’Reilly 2026 · RASolute 302](https://doi.org/10.1056/NEJMoa2605555) · [FDA · daraxonrasib approval, August 26, 2026](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/220910Orig1s000Approv.pdf) · [KEAP1–NRF2 and KRAS inhibitor resistance, 2026](https://pubmed.ncbi.nlm.nih.gov/42079131/) |
| 18 | Progression despite subsequent therapy; cachexia and recurrent obstruction | Reassess obstruction, infection, nutrition, oral absorption and goals. Cachexia and recurrent obstruction limit transportability of trial estimates. [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) · [O’Reilly 2026 · RASolute 302](https://doi.org/10.1056/NEJMoa2605555) |
| 21 | Hospice care; death at month 21 | End observation at hospice death. No month 24 response or research sampling. [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |

**Selective G12D inhibition** (phase 1). At month 12, prior standard therapy fits. ECOG 0–1 and organ function require confirmation. Previous direct RAS therapy excludes participation, affecting sequencing after daraxonrasib. Registry status recruiting, posted 2026-06-03. [NCT06040541](https://clinicaltrials.gov/study/NCT06040541)

**RASolute 302** (phase 3). Previously treated metastatic setting at month 12. Comparator evidence for approved treatment. Applicability declines with obstruction, poor intake or impaired performance. Registry status active not recruiting, posted 2026-06-02. [NCT06625320](https://clinicaltrials.gov/study/NCT06625320)

### Molecular detection of progression

Serial plasma KRAS G12D plus scheduled CT versus Scheduled contrast CT and clinical review. Paired prospective diagnostic cohort. Keep plasma results blinded to clinicians.

**Measurement.** Sensitivity at the first confirmed progression, false alerts per patient and lead time in days. Report baseline non-shedders and missing samples in the full cohort. Pretreatment to first confirmed progression, with paired draws at each scan.

**Reference standard.** Blinded central RECIST 1.1 read with follow-up of equivocal lesions. **Interpretive limits.** Non-shedding, biliary illness, variable scan spacing and lead-time bias.

### Selective versus multi-selective RAS inhibition after chemotherapy

Selective active-state KRAS G12D inhibition versus Contemporaneous standard therapy including daraxonrasib when appropriate. Prospective comparative protocol after early-phase safety and demonstration of equipoise. Stratify prior direct RAS exposure.

**Measurement.** OS from randomization, centrally reviewed PFS, grade ≥3 toxicity, function and quality of life. At first confirmed progression after chemotherapy, until death or cutoff.

**Interpretive limits.** Poor absorption, treatment selection and exclusion of previously RAS-treated patients from the cited selective-agent trial.

## AN-R-PDAC-002 · BRCA2-associated locally advanced PDAC, M0

| Month | Fictional history | Evidence and decision at that point |
|---:|---|---|
| 0 | 4.1 cm pancreatic mass with major arterial involvement; pathogenic germline BRCA2 variant | Major arterial involvement and M0 define a locally advanced decision. Document vascular anatomy, germline counseling and fitness for induction platinum. Abdominal fields with gemcitabine/nab-paclitaxel are a distinct first-line option studied in unselected locally advanced disease. [O’Reilly 2020 · cisplatin–gemcitabine ± veliparib](https://pubmed.ncbi.nlm.nih.gov/31976786/) · [Babiker 2025 · PANOVA-3](https://pubmed.ncbi.nlm.nih.gov/40448572/) · [FDA · Optune Pax approval](https://www.fda.gov/news-events/press-announcements/fda-approves-first-its-kind-device-treat-pancreatic-cancer) · [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |
| 3 | Platinum-containing chemotherapy response | Document platinum exposure, objective response, toxicity and duration. BRCA2 dysfunction can impair homologous recombination and increase susceptibility to platinum DNA damage. Biallelic loss is unreported. [O’Reilly 2020 · cisplatin–gemcitabine ± veliparib](https://pubmed.ncbi.nlm.nih.gov/31976786/) · [Brown 2023 · BRCA/PALB2 reversions](https://pubmed.ncbi.nlm.nih.gov/37486343/) |
| 6 | Mass 2.6 cm; multidisciplinary resectability assessment | Restage vascular contact and exclude distant spread. A 2.6 cm residual mass alone cannot determine resectability. Review with pancreas surgery, radiology and oncology. [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |
| 12 | Conversion surgery after expert review; surveillance | Surgery occurred. Capture margin, nodes, perioperative therapy, restaging and recovery before assessing postoperative studies. These details are absent. APOLLO addresses this setting. [NCI · pancreatic treatment PDQ](https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq) |
| 18 | New biopsy-confirmed hepatic metastasis | Biopsy establishes distant relapse. Compare recurrent and archival tissue with plasma if available to investigate restored BRCA2 reading frame. Prior PARP exposure is undocumented. [Brown 2023 · BRCA/PALB2 reversions](https://pubmed.ncbi.nlm.nih.gov/37486343/) |
| 24 | Metastatic disease under subsequent systemic management | Subsequent systemic therapy is unspecified. Reassess platinum interval, neuropathy and performance. POLO becomes relevant only with documented nonprogression during ≥16 weeks of first-line platinum in the metastatic setting. [Golan 2019 · POLO](https://pubmed.ncbi.nlm.nih.gov/31157963/) · [Kindler 2022 · POLO final OS](https://pubmed.ncbi.nlm.nih.gov/35834777/) |

**APOLLO** (phase 2). Month 12 postoperative window only if restaging shows no disease, ≥12 weeks of perioperative multiagent therapy, and randomization 3–12 weeks after last treatment. Prior platinum progression excludes. Month 18 metastasis closes this window. Registry status recruiting, posted 2026-12-02. [NCT04858334](https://clinicaltrials.gov/study/NCT04858334)

### Detection of putative BRCA2 reversion at metastatic relapse

Paired plasma and recurrent-tissue BRCA2 sequencing versus Archived primary tumor genotype alone. Paired translational cohort at first relapse, stratified by prior platinum and PARP exposure.

**Measurement.** Plasma–tissue concordance, assay failures, proportion with a confirmed reversion and subsequent platinum response by reversion status. At biopsy-confirmed relapse before subsequent systemic therapy, then through first restaging.

**Reference standard.** Orthogonally confirmed tumor reversion with predicted reading-frame restoration. Functional repair remains a separate question. **Interpretive limits.** Low tumor fraction, biopsy selection and non-reversion causes of resistance. Negative plasma is indeterminate when shedding is inadequate.

### PARP dependence after resection in BRCA2-associated disease

Postoperative maintenance olaparib versus Placebo following completed perioperative care. Use APOLLO as the registered randomized test in eligible patients. Stratify any later analyses by previous platinum duration and margin status.

**Measurement.** Relapse-free survival from randomization, OS, cytopenias, treatment discontinuation and quality of life. After recovery and perioperative therapy while recurrence-free, through relapse or protocol cutoff.

**Interpretive limits.** Uncertain postoperative residual disease biology and enrichment for platinum-sensitive survivors.

## AN-R-GBM-001 · MGMT-methylated IDH-wildtype glioblastoma

| Month | Fictional history | Evidence and decision at that point |
|---:|---|---|
| 0 | Left frontal enhancing mass 4.6 cm; aphasia, seizures; KPS 80 | Eloquent left frontal lesion, KPS 80 and seizures support functional mapping, seizure management and maximal safe tissue acquisition. Record integrated IDH/MGMT diagnosis and baseline language. [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) · [Hegi 2005 · MGMT tissue substudy](https://pubmed.ncbi.nlm.nih.gov/15758010/) |
| 3 | Maximal safe resection and chemoradiotherapy | Resection and chemoradiation documented. Standard evidence supports RT with concurrent/adjuvant TMZ and a maintenance TTFields discussion if progression-free. Drug details and device use are undocumented. [Stupp 2005 · initial chemoradiation](https://pubmed.ncbi.nlm.nih.gov/15758009/) · [Hegi 2005 · MGMT tissue substudy](https://pubmed.ncbi.nlm.nih.gov/15758010/) · [Stupp 2017 · EF-14](https://pubmed.ncbi.nlm.nih.gov/29260225/) |
| 6 | Enhancement adjudicated as pseudoprogression | Retain the adjudicated pseudoprogression label. Reconstruct exact RT completion date, post-RT baseline, steroid trend and interval MRI. Evaluate perfusion against independent follow-up. [Wen 2023 · RANO 2.0](https://doi.org/10.1200/JCO.23.01059) · [Hu 2012 · fractional tumor burden on perfusion MRI](https://pubmed.ncbi.nlm.nih.gov/22561797/) |
| 12 | Stable imaging, mild aphasia | Stable imaging with aphasia warrants independent language, functional and seizure measures. Radiographic stability alone cannot capture disability. [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) · [Wen 2023 · RANO 2.0](https://doi.org/10.1200/JCO.23.01059) |
| 18 | Confirmed focal recurrence; salvage assessment | Confirmed focal recurrence prompts evaluation for repeat resection, selected reirradiation, systemic salvage or a trial. Compare archived and clinically obtained recurrent tissue for mismatch-repair evolution if TMZ exposure is confirmed. Local BBB delivery is an investigational question. [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) · [Touat 2020 · mechanisms of glioma hypermutation](https://pubmed.ncbi.nlm.nih.gov/32322066/) · [Sonabend 2023 · ultrasound and brain drug exposure](https://pubmed.ncbi.nlm.nih.gov/37142373/) · [Wen 2026 · GBM AGILE regorafenib arm](https://pubmed.ncbi.nlm.nih.gov/41980234/) |
| 24 | Recurrent tumor; KPS 60 | At KPS 60, reassess function, caregiver burden and supportive priorities. Focal recurrence at month 18 did not guarantee eligibility then or now. [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) · [Sonabend 2023 · ultrasound and brain drug exposure](https://pubmed.ncbi.nlm.nih.gov/37142373/) |

**Ultrasound BBB opening** (phase 1/phase 2). Month 18 focal recurrence permits consideration of the research question. Protocol requires resection candidacy, KPS ≥70 and steroid limits. Month 18 KPS is unknown and month 24 KPS is 60. Registry status active not recruiting, posted 2026-10-26. [NCT04528680](https://clinicaltrials.gov/study/NCT04528680)

**GBM AGILE** (phase 2/phase 3). Recurrence cohort requires contemporaneous KPS ≥70. A recruiting platform does not mean the reported regorafenib arm is open. Registry status recruiting, posted 2026-11-02. [NCT03970447](https://clinicaltrials.gov/study/NCT03970447)

### Distinguishing viable tumor from treatment effect

Standard MRI plus perfusion-derived tumor burden versus Standard anatomic MRI. Prospective paired blinded reads with predeclared thresholds and separate adjudicators.

**Measurement.** Sensitivity and specificity for active progression, indeterminate proportion and premature treatment switches. First equivocal post-RT scan through confirmatory assessment.

**Reference standard.** Independent longitudinal RANO 2.0 adjudication with clinically indicated pathology when available. Exclude index perfusion from adjudication. **Interpretive limits.** Mixed tumor and necrosis, scanner variability, steroids and selective biopsy verification.

### Drug delivery at the infiltrative margin of resectable focal recurrence

Ultrasound-mediated BBB opening with systemic drug versus Matched unsonicated peritumoral tissue under the same systemic exposure. Paired pharmacokinetic and safety study in surgical candidates. A later controlled clinical trial would be needed to estimate patient benefit.

**Measurement.** Paired tissue-to-plasma drug concentration, dose-limiting neurologic toxicity, seizures and functional decline. At recurrent resection and through first treatment cycle for early toxicity.

**Interpretive limits.** Surgical selection, local field coverage, encephalopathy and nonuniform exposure.

## AN-R-GBM-002 · MGMT-unmethylated multifocal IDH-wildtype glioblastoma

| Month | Fictional history | Evidence and decision at that point |
|---:|---|---|
| 0 | Multifocal disease, hemiparesis; KPS 70 | Multifocal disease, hemiparesis and KPS 70 favor a representative safe biopsy if extensive resection is infeasible. Document sampled focus and validated MGMT result. Unsampled foci can differ. [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) · [Abou-El-Ardat 2017 · multiregion multifocal GBM](https://pubmed.ncbi.nlm.nih.gov/28201779/) |
| 3 | Biopsy and individualized radiation-based management | Biopsy and individualized radiation documented. At 68, compare standard or short-course RT with fitness, goals and TMZ tradeoffs. The case specifies neither dose nor TMZ. [Perry 2017 · short-course radiation](https://pubmed.ncbi.nlm.nih.gov/28296618/) · [Stupp 2005 · initial chemoradiation](https://pubmed.ncbi.nlm.nih.gov/15758009/) |
| 6 | Infiltrative progression, edema and steroid dependence | Edema and steroid dependence complicate enhancement and functional decline. Record lesion-level MRI, neurologic function and steroid dose. Diffuse distribution limits surgery and focal delivery. [Abou-El-Ardat 2017 · multiregion multifocal GBM](https://pubmed.ncbi.nlm.nih.gov/28201779/) · [Wen 2023 · RANO 2.0](https://doi.org/10.1200/JCO.23.01059) · [Sonabend 2023 · ultrasound and brain drug exposure](https://pubmed.ncbi.nlm.nih.gov/37142373/) |
| 12 | Further neurologic deterioration despite salvage | After deterioration on unspecified salvage, assess symptom-directed edema management, rehabilitation and palliative priorities. A negative randomized regorafenib comparison weighs against assuming kinase inhibition improves survival. [Wen 2026 · GBM AGILE regorafenib arm](https://pubmed.ncbi.nlm.nih.gov/41980234/) · [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) |
| 15 | Death at month 15 | Stop at death. No later imaging, steroid, or performance observations. [NCI · brain treatment PDQ](https://www.cancer.gov/types/brain/hp/adult-brain-treatment-pdq) |

**Gliofocus** (phase 3). Baseline after biopsy and before radiation only. KPS 70 meets the minimum, but standard-course RT suitability, validated MGMT assay, adequate tissue and stable/decreasing dexamethasone ≤5 mg/day require verification. Prior RT at month 3 closes this window. Registry status active not recruiting, posted 2026-07-01. [NCT06388733](https://clinicaltrials.gov/study/NCT06388733)

**GBM AGILE** (phase 2/phase 3). The newly diagnosed stratum accepts biopsy and KPS ≥60. Recurrent stratum requires KPS ≥70. Later performance and arm-specific eligibility are unknown. Registry status recruiting, posted 2026-11-02. [NCT03970447](https://clinicaltrials.gov/study/NCT03970447)

### Discordant behavior across multifocal lesions

Lesion-level MRI and neurologic assessment with recorded steroid exposure versus Conventional aggregate enhancement assessment. Prospective paired reads with patient-level analysis and clustered lesion-level secondary analysis.

**Measurement.** Discordance in progression calls, false progression, relation to neurologic decline and steroid burden. Post-RT baseline through progression or death, with contemporaneous steroid records.

**Reference standard.** Independent longitudinal clinical and MRI adjudication using RANO 2.0, plus clinically available tissue. **Interpretive limits.** Edema, steroids, nonenhancing disease and informative loss of follow-up as function declines.

### PARP inhibition in newly diagnosed MGMT-unmethylated GBM

Niraparib with radiation then maintenance niraparib versus Radiation with concurrent and maintenance TMZ. Registered phase III Gliofocus comparison. Assess whether the multifocal, biopsy-only phenotype was represented before subgroup extrapolation.

**Measurement.** OS from randomization, PFS, neurocognition, quality of life and hematologic toxicity. New diagnosis before RT through death or protocol cutoff.

**Interpretive limits.** MGMT expression can repair alkylation damage. An unmethylated result does not demonstrate PARP dependence. RT fitness and baseline steroids select participants.

## Pivotal study PICOT extractions

Time is measured from the study-specific origin. HR denotes hazard ratio. Survival values are medians.

### Wainberg 2023 · NAPOLI 3

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 770 untreated metastatic PDAC, ECOG 0–1 | NALIRIFOX | Gemcitabine plus nab-paclitaxel | Median overall survival (OS) 11.1 vs 9.2 months, HR 0.83 (95% CI 0.70–0.99). | From randomization, median follow-up 16.1 months | Open-label phase III RCT |

[Wainberg 2023 · NAPOLI 3](https://pubmed.ncbi.nlm.nih.gov/37708904/)

### O’Reilly 2026 · RASolute 302

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 500 previously treated metastatic PDAC patients, ECOG 0–1. Primary analysis in RAS G12-mutated tumors. | Daraxonrasib, a multi-selective active-RAS inhibitor | Investigator-selected chemotherapy | G12 population median OS 13.2 vs 6.6 months. Across all randomized patients median OS 13.2 vs 6.7 months, HR 0.40 (0.30–0.53). The G12 analysis pools alleles. | From randomization to death or centrally assessed progression, February 2026 cutoff | Open-label phase III RCT |

[O’Reilly 2026 · RASolute 302](https://doi.org/10.1056/NEJMoa2605555)

### O’Reilly 2020 · cisplatin–gemcitabine ± veliparib

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 50 evaluable, untreated stage III/IV PDAC, germline BRCA1/2 or PALB2 | Veliparib plus cisplatin and gemcitabine | Cisplatin and gemcitabine | Objective response 74.1% vs 65.2%, P=.55. The study supports platinum activity. Both arms received platinum. | During first-line therapy through progression | Randomized open-label phase II |

[O’Reilly 2020 · cisplatin–gemcitabine ± veliparib](https://pubmed.ncbi.nlm.nih.gov/31976786/)

### Golan 2019 · POLO

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 154 metastatic germline BRCA1/2 PDAC patients without progression after ≥16 weeks of first-line platinum | Maintenance olaparib | Placebo | Median progression-free survival (PFS) 7.4 vs 3.8 months, HR 0.53 (0.35–0.82). | From maintenance randomization, after platinum selection | Double-blind phase III RCT |

[Golan 2019 · POLO](https://pubmed.ncbi.nlm.nih.gov/31157963/)

### Kindler 2022 · POLO final OS

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| Same 154 randomized POLO participants | Maintenance olaparib | Placebo | Median OS 19.0 vs 19.2 months, HR 0.83 (0.56–1.22). Final analysis did not establish an OS advantage. | From maintenance randomization to death, final OS analysis | Prespecified follow-up of the same phase III RCT |

[Kindler 2022 · POLO final OS](https://pubmed.ncbi.nlm.nih.gov/35834777/)

### Babiker 2025 · PANOVA-3

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 571 patients with newly diagnosed locally advanced pancreatic adenocarcinoma | Abdominal tumor treating fields plus gemcitabine/nab-paclitaxel | Same chemotherapy alone | Median OS 16.2 vs 14.2 months, HR 0.82 (0.68–0.99). BRCA2-directed platinum and conversion surgery were outside the comparison. | From randomization through death | Open-label phase III RCT |

[Babiker 2025 · PANOVA-3](https://pubmed.ncbi.nlm.nih.gov/40448572/)

### Stupp 2005 · initial chemoradiation

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 573 adults with newly diagnosed histologic glioblastoma | Radiation plus concurrent and adjuvant temozolomide (TMZ) | Radiation alone | Median OS 14.6 vs 12.1 months, HR 0.63 (0.52–0.75). | From randomization, median follow-up 28 months | Phase III RCT predating modern IDH classification |

[Stupp 2005 · initial chemoradiation](https://pubmed.ncbi.nlm.nih.gov/15758009/)

### Hegi 2005 · MGMT tissue substudy

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 206 assessable specimens from the Stupp trial, 45% methylated | Radiation plus concurrent/adjuvant TMZ | Radiation alone within MGMT strata | Methylated subgroup median OS 21.7 vs 15.3 months. MGMT methylation also carried favorable prognosis. Tissue availability limits transportability. | OS from parent trial randomization | Retrospective biomarker analysis within an RCT |

[Hegi 2005 · MGMT tissue substudy](https://pubmed.ncbi.nlm.nih.gov/15758010/)

### Stupp 2017 · EF-14

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 695 patients without progression after initial chemoradiation | Tumor treating fields plus maintenance TMZ | Maintenance TMZ alone | Median OS 20.9 vs 16.0 months, HR 0.63 (0.53–0.76). Device burden and scalp toxicity affect acceptability. | From post-chemoradiation randomization | Open-label phase III RCT |

[Stupp 2017 · EF-14](https://pubmed.ncbi.nlm.nih.gov/29260225/)

### Perry 2017 · short-course radiation

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| 562 adults aged ≥65 with newly diagnosed glioblastoma | Short-course radiation with concurrent/adjuvant TMZ | Short-course radiation alone | Overall median OS 9.3 vs 7.6 months. Unmethylated subgroup 10.0 vs 7.9 months, HR 0.75 (0.56–1.01). Benefit in this subgroup remains uncertain. | From randomization through death | Randomized phase III, biomarker subgroup analysis |

[Perry 2017 · short-course radiation](https://pubmed.ncbi.nlm.nih.gov/28296618/)

### Wen 2026 · GBM AGILE regorafenib arm

| Population | Intervention | Comparator | Outcome | Time | Trial type |
|---|---|---|---|---|---|
| Newly diagnosed MGMT-unmethylated or recurrent GBM | Regorafenib-containing study arm | Standard TMZ/radiation in newly diagnosed disease or lomustine at recurrence | No OS superiority in either setting, with increased toxicity. Adjusted recurrent median OS 9.2 vs 9.7 months. | From randomization to death within each setting | Bayesian randomized phase II/III platform arm |

[Wen 2026 · GBM AGILE regorafenib arm](https://pubmed.ncbi.nlm.nih.gov/41980234/)

## Translational evidence and evidentiary limits

**Preclinical preprint.** Pancreatic cancer models linked KEAP1 loss to resistance to selected RAS inhibitors. No validated predictive test or clinical combination follows from the model. [KEAP1–NRF2 and KRAS inhibitor resistance, 2026](https://pubmed.ncbi.nlm.nih.gov/42079131/)

**Human longitudinal observational study.** In 20 of 30 patients with baseline-detectable ctDNA assessed for progression, the assay signaled progression with a median lead time of 23 days. Non-shedders and ascertainment timing limit generalization. [Edland 2023 · serial plasma KRAS](https://pubmed.ncbi.nlm.nih.gov/37341038/)

**Human translational cohort.** Paired plasma after progression on maintenance rucaparib identified reversion variants in a subset, associated with poor subsequent platinum outcomes. Selection by prior PARP exposure matters. [Brown 2023 · BRCA/PALB2 reversions](https://pubmed.ncbi.nlm.nih.gov/37486343/)

**Human imaging/pathology correlation.** Perfusion-derived fractional tumor burden correlated with histologic tumor in recurrent enhancing lesions. Surgical selection, mixed pathology, scanner and processing differences limit thresholds. [Hu 2012 · fractional tumor burden on perfusion MRI](https://pubmed.ncbi.nlm.nih.gov/22561797/)

**Human tumor sequencing and experimental models.** Recurrent gliomas exposed to TMZ can acquire mismatch-repair defects with hypermutation. Such tumors showed little evidence of checkpoint-inhibitor sensitivity. [Touat 2020 · mechanisms of glioma hypermutation](https://pubmed.ncbi.nlm.nih.gov/32322066/)

**Human multiregion tissue sequencing.** Separate foci shared an ancestral clone yet carried divergent alterations. One core can miss regional biology. Profiling every focus has no demonstrated outcome benefit. [Abou-El-Ardat 2017 · multiregion multifocal GBM](https://pubmed.ncbi.nlm.nih.gov/28201779/)

**Human phase I safety and pharmacokinetics.** 17 treated at recurrence. Sonicated samples had higher paclitaxel exposure than unsonicated samples in a tissue subset. Grade 3 encephalopathy occurred. Survival benefit requires controlled testing. [Sonabend 2023 · ultrasound and brain drug exposure](https://pubmed.ncbi.nlm.nih.gov/37142373/)

## Before promotion

GI oncology and pancreatic surgery should verify treatment sequence, operability and trial windows. Neuro-oncology and neuroradiology should independently verify imaging criteria, timing, drug exposure and functional eligibility. A second extractor should reconcile endpoints with primary tables and supplements. Prospective diagnostic studies need prespecified missing-data handling, blinded adjudication and a separate clinical-utility test before assay-triggered treatment changes.
