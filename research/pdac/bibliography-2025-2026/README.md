# PDAC case literature, 2025–2026

Research bibliography for Agent PCP Office Autonotes / AutoNote SLM.

Search cutoff: **12/01/26**. Publication window: **01/01/25–12/01/26**. Dates inside the source exports use ISO format for sorting.

## Scope and counts

The core contains **173 published PDAC articles**: 97 from 2026 and 76 from 2025, comprising 151 individual-case/clinical-vignette articles and 22 focused small-series articles. Counts describe articles, not unique patients.

The complete exports retain 67 related variant/mixed/ectopic pancreatic carcinoma reports and 298 unresolved candidates in separate appendices. The JSON audit also retains 609 exclusions, for **1,147 unique screened records**.

This is a broad bibliography with conservative histology screening. It is not an exhaustive systematic review or a clinical approval of the reported interventions. The documented case-series scope includes at most 20 patients in the original reported component. First online publication is preferred to later issue assignment; incomplete dates remain explicitly marked. Multiple publications may describe the same patient.

The files contain public bibliographic metadata, source links and screening notes. Article abstracts, article bodies and identifiable patient records are not included. These are references to published cases, not synthetic patient fixtures and not model-training examples.

## Files

| File | Contents |
|---|---|
| [HTML bibliography](PDAC_Case_Bibliography_2025_2026.html) | Readable report with confirmed, related-variant and unresolved sections; open the downloaded HTML in a browser. |
| [Plain-text bibliography](PDAC_Case_Bibliography_2025_2026.txt) | Full bibliographic titles, journal names, dates, identifiers and screening notes. |
| [JSON manifest](PDAC_Case_Bibliography_2025_2026.manifest.json) and [JSON parts](json-parts/) | Complete original JSON audit containing all 1,147 records, statuses, source URLs, methods and search metadata; assemble as described below. |
| [RIS citations](PDAC_Confirmed_Cases_2025_2026.ris) | The 173 confirmed core articles for a reference manager. |

The large JSON is published as eight lossless UTF-8 parts because the upload connection could not transfer it as a single file. Concatenating the parts reproduces the original 1,703,764-byte JSON exactly, including all exclusions and search metadata. No records or fields were removed. Individual parts are text fragments, not independent JSON documents.

From this directory on a system with a POSIX shell:

```sh
cat json-parts/PDAC_Case_Bibliography_2025_2026.json.part-* > PDAC_Case_Bibliography_2025_2026.json
git hash-object PDAC_Case_Bibliography_2025_2026.json
```

Expected Git blob SHA: `3ba5dcf8679a01ae11f433cbc6f457acdfcf9bdc`. The manifest lists each part in assembly order with its byte count and Git blob SHA.

A prebuilt ZIP is not included in this repository. After assembling the JSON, a local four-export ZIP can be created with:

```sh
zip PDAC_Case_Bibliography_2025_2026.zip PDAC_Case_Bibliography_2025_2026.html PDAC_Case_Bibliography_2025_2026.txt PDAC_Case_Bibliography_2025_2026.json PDAC_Confirmed_Cases_2025_2026.ris
```

## Access and research status

F = free full text located through a publisher or repository; open licenses were not exhaustively audited. S = explicit publisher subscription/restricted-access notice. A = public citation/abstract available, with current full-text access unverified. Core counts: **140 F, 5 S, 28 A**. A PMC identifier alone does not establish current free access; embargoes are documented.

Conventional invasive ductal/tubular carcinomas associated with IPMN or MCN can enter the core when their invasive subtype is established. Special histologies and unresolved pancreatic origins remain separate. Exceptional responses and experimental treatments are hypothesis-generating observations; they do not establish comparative efficacy or cure.

The dated records below are newest first within each year. Incomplete dates are grouped separately. Each author/year links to a public source record. The full exports provide the detailed methodology and limitations. This publication adds a literature reference collection; it does not make the simulation engine clinically validated.

## Confirmed PDAC article index

### 2026 — dated records, newest first

| Publication date | First author and year | Case subject | Access |
|---|---|---|---|
| 2026-11-20 | [Lu (2026)](https://pubmed.ncbi.nlm.nih.gov/43065141/) | Complete chemoimmunotherapy response; immune profiling | F |
| 2026-11-17 | [Burns (2026)](https://www.frontiersin.org/journals/oncology/articles/10.3389/fonc.2026.1994649/full) | Salvage histotripsy after multimodal treatment | F |
| 2026-11-05 | [Fu (2026)](https://pubmed.ncbi.nlm.nih.gov/43005647/) | Perihilar co-ablation of liver metastasis | F |
| 2026-11-02 | [Salvadores Palacios (2026)](https://pubmed.ncbi.nlm.nih.gov/43040550/) | Tension pneumobilia and atypical biliary obstruction | F |
| 2026-10-29 | [Chapochnick (2026)](https://pubmed.ncbi.nlm.nih.gov/42952105/) | Pancreatectomy and vascular reconstruction after FOLFIRINOX | F |
| 2026-10-20 | [Inamoto (2026)](https://pubmed.ncbi.nlm.nih.gov/42920464/) | Remnant gastric cancer surgery after prior PDAC | F |
| 2026-10-19 | [Sokolov (2026)](https://pubmed.ncbi.nlm.nih.gov/42941632/) | Synchronous gastric cancer and PDAC surgery | F |
| 2026-10-16 | [Yoshioka (2026)](https://pubmed.ncbi.nlm.nih.gov/42890554/) | Whipple surgery after sleeve gastrectomy | F |
| 2026-10-12 | [Yuan (2026)](https://pubmed.ncbi.nlm.nih.gov/42935668/) | Leptomeningeal relapse after pathologic complete response; PALB2 | F |
| 2026-10-02 | [Tanaka (2026)](https://pubmed.ncbi.nlm.nih.gov/42831115/) | Concurrent active tuberculosis and PDAC | F |
| 2026-10-01 | [Lucchetti (2026)](https://pubmed.ncbi.nlm.nih.gov/42823154/) | NCOA4-RET fusion and selpercatinib response | A |
| 2026-09-30 | [Ghattas (2026)](https://pubmed.ncbi.nlm.nih.gov/43006085/) | Arterial variants at pancreatectomy; 2/3 explicitly ductal [series] | F |
| 2026-09-29 | [Degrauwe (2026)](https://pubmed.ncbi.nlm.nih.gov/42938317/) | Father and son with PDAC and BRIP1 variant of uncertain significance [series] | F |
| 2026-09-28 | [El Aalaoui (2026)](https://pubmed.ncbi.nlm.nih.gov/42808119/) | Spleen-preserving total duodenopancreatectomy | F |
| 2026-09-26 | [Matsuya (2026)](https://pubmed.ncbi.nlm.nih.gov/42819604/) | PDAC after liver transplantation | F |
| 2026-09-18 | [Chen (2026)](https://pubmed.ncbi.nlm.nih.gov/42827491/) | DC-CIK cellular therapy | F |
| 2026-09-16 | [Alarabiyat (2026)](https://pubmed.ncbi.nlm.nih.gov/42749472/) | Temporary mesocaval shunt; six PDAC patients [series] | A |
| 2026-09-14 | [Wei (2026)](https://pubmed.ncbi.nlm.nih.gov/42788018/) | Concurrent EGFR and BRCA1 alterations | F |
| 2026-09-09 | [Ait Ali (2026)](https://pubmed.ncbi.nlm.nih.gov/42857438/) | Scalp metastasis as initial presentation | F |
| 2026-09-09 | [Wang (2026)](https://pubmed.ncbi.nlm.nih.gov/42779964/) | Repeated irreversible electroporation | F |
| 2026-08-31 | [Julakanti (2026)](https://pubmed.ncbi.nlm.nih.gov/42689189/) | PALB2 carrier with multiple primary cancers | F |
| 2026-08-25 | [Bi (2026)](https://pubmed.ncbi.nlm.nih.gov/42712381/) | Pancreaticoduodenectomy with moyamoya disease | F |
| 2026-08-25 | [Varzaru (2026)](https://pubmed.ncbi.nlm.nih.gov/42784010/) | Long survival; KRAS G12R and ultra-low-VAF SMAD4 | F |
| 2026-08-24 | [Uehara (2026)](https://pubmed.ncbi.nlm.nih.gov/42639631/) | Plasmapheresis followed by neoadjuvant chemotherapy | F |
| 2026-08-19 | [İyikesici (2026)](https://pubmed.ncbi.nlm.nih.gov/42645394/) | Individualized multimodal metabolic-treatment report | F |
| 2026-08-14 | [Tiesi (2026)](https://pubmed.ncbi.nlm.nih.gov/42924051/) | Trans-arterial microperfusion in two locally advanced PDAC cases [series] | F |
| 2026-08-04 | [Tulyte-Kirzova (2026)](https://pubmed.ncbi.nlm.nih.gov/42694694/) | Liposomal irinotecan/5-FU response | F |
| 2026-08-03 | [Ding (2026)](https://pubmed.ncbi.nlm.nih.gov/42609600/) | Oligometastatic radiotherapy and more than eleven-year survival | F |
| 2026-08-01 | [Ami (2026)](https://pubmed.ncbi.nlm.nih.gov/42541689/) | Infected retroperitoneal fat necrosis after distal pancreatectomy | F |
| 2026-08-01 | [Garcia (2026)](https://pubmed.ncbi.nlm.nih.gov/42958068/) | Pancreatic panniculitis as sole presenting manifestation | F |
| 2026-07-24 | [Yang (2026)](https://pubmed.ncbi.nlm.nih.gov/42499104/) | Islet autotransplantation and nursing after total pancreatectomy | F |
| 2026-07-23 | [Woo (2026)](https://pubmed.ncbi.nlm.nih.gov/42589886/) | IPMN-associated PDAC; APC-altered liver metastasis | F |
| 2026-07-20 | [Nakaoka (2026)](https://pubmed.ncbi.nlm.nih.gov/42780479/) | Conversion surgery after liposomal irinotecan and fluorouracil | S |
| 2026-07-16 | [Esmail (2026)](https://pubmed.ncbi.nlm.nih.gov/42500568/) | NALIRIFOX exceptional response | F |
| 2026-07-10 | [Sawai (2026)](https://pubmed.ncbi.nlm.nih.gov/42438003/) | IPMN-derived invasive ductal carcinoma | S |
| 2026-07-07 | [Tazuma (2026)](https://pubmed.ncbi.nlm.nih.gov/42412359/) | GP2-NTRK1 fusion and sequential TRK inhibitors | S |
| 2026-07-03 | [Takata (2026)](https://pubmed.ncbi.nlm.nih.gov/42404091/) | MSI-high high-TMB pancreatic ductal carcinoma treated with pembrolizumab | F |
| 2026-06-29 | [Lin (2026)](https://pubmed.ncbi.nlm.nih.gov/42444795/) | Diagnostic cascade after coronary stenting | F |
| 2026-06-25 | [Miceli (2026)](https://pubmed.ncbi.nlm.nih.gov/42449995/) | Immunotherapy response in MSS/TMB-high PDAC | F |
| 2026-06-24 | [Sayagués (2026)](https://pubmed.ncbi.nlm.nih.gov/42449953/) | EIF3E::RSPO2 fusion PDAC | F |
| 2026-06-24 | [Song (2026)](https://pubmed.ncbi.nlm.nih.gov/42422810/) | Metastatic PDAC masked by gastroduodenal ulcers | F |
| 2026-06-23 | [Hemmelová (2026)](https://pubmed.ncbi.nlm.nih.gov/42331754/) | Post-Whipple Clostridioides difficile colitis requiring colectomy | F |
| 2026-06-23 | [Ringden (2026)](https://pubmed.ncbi.nlm.nih.gov/42416078/) | Long-term follow-up after allogeneic HCT [series] | F |
| 2026-06-20 | [Miwa (2026)](https://pubmed.ncbi.nlm.nih.gov/42368419/) | Liver and lung metastasectomy | F |
| 2026-06-15 | [Baik (2026)](https://pubmed.ncbi.nlm.nih.gov/42376656/) | Afferent-loop obstruction | F |
| 2026-06-14 | [Adeniran (2026)](https://pubmed.ncbi.nlm.nih.gov/42305908/) | Synchronous rectal metastasis | F |
| 2026-06-11 | [Florou (2026)](https://pubmed.ncbi.nlm.nih.gov/42325928/) | Vanishing liver metastases in pancreatic cancer: A case report | F |
| 2026-06-11 | [Strijk (2026)](https://pubmed.ncbi.nlm.nih.gov/42524555/) | KRAS-wildtype, MSI and high-TMB long survival | F |
| 2026-06-04 | [Fatyanova (2026)](https://pubmed.ncbi.nlm.nih.gov/42244157/) | Metachronous PDAC after a separate pancreatic neuroendocrine primary | F |
| 2026-06-03 | [Qajia (2026)](https://pubmed.ncbi.nlm.nih.gov/42293505/) | PDAC with suspected autoimmune pancreatitis and elevated IgG4 | F |
| 2026-05-29 | [Rapanotti (2026)](https://pubmed.ncbi.nlm.nih.gov/42294309/) | Eleven-patient E-cadherin/vimentin biomarker pilot labeled Case Report [series] | F |
| 2026-05-28 | [Uzunoglu (2026)](https://pubmed.ncbi.nlm.nih.gov/42229164/) | Two-stage pancreatic reconstruction; nine cases [series] | A |
| 2026-05-27 | [Liu (2026)](https://pubmed.ncbi.nlm.nih.gov/42203742/) | ITSN1-ALK fusion; alectinib | F |
| 2026-05-26 | [Anilkumar (2026)](https://pubmed.ncbi.nlm.nih.gov/42367494/) | Early relapse of stage IB KRAS G12D PDAC | F |
| 2026-05-25 | [Pusceddu (2026)](https://pubmed.ncbi.nlm.nih.gov/42279308/) | Cryoablation pain palliation; eleven cases [series] | F |
| 2026-05-15 | [Wiboonkhwan (2026)](https://pubmed.ncbi.nlm.nih.gov/42141338/) | Fluorescence-guided remnant-sparing distal pancreatectomy | A |
| 2026-05-13 | [Coley (2026)](https://pubmed.ncbi.nlm.nih.gov/42128438/) | Fulminant peritoneal carcinomatosis and CDKN2A/B loss | A |
| 2026-05-10 | [Pereira (2026)](https://pubmed.ncbi.nlm.nih.gov/42272600/) | Phosphorus-32 microparticles before resection | F |
| 2026-04-29 | [Le (2026)](https://pubmed.ncbi.nlm.nih.gov/42053784/) | Venetoclax pharmacokinetics after Whipple for synchronous AML and PDAC | A |
| 2026-04-28 | [Khalife (2026)](https://pubmed.ncbi.nlm.nih.gov/42058533/) | Duplicated cystic duct found during Whipple surgery | F |
| 2026-04-28 | [Lawrence (2026)](https://pubmed.ncbi.nlm.nih.gov/42065091/) | Germline RAD51C-associated PDAC | F |
| 2026-04-22 | [Zhong (2026)](https://pubmed.ncbi.nlm.nih.gov/42017925/) | AFP biomarker | F |
| 2026-04-18 | [Takahashi (2026)](https://pubmed.ncbi.nlm.nih.gov/42022141/) | Radiofrequency ablation of PDAC liver oligometastasis | F |
| 2026-04-17 | [Tomioka (2026)](https://pubmed.ncbi.nlm.nih.gov/42011306/) | De novo remnant PDAC after bile-duct cancer | F |
| 2026-04-13 | [Gharaybeh (2026)](https://pubmed.ncbi.nlm.nih.gov/42052496/) | Discordant liquid biopsy and emergent MSI-high status | F |
| 2026-04-11 | [Urano (2026)](https://pubmed.ncbi.nlm.nih.gov/41978817/) | Gastric metastasis | F |
| 2026-04-10 | [Horie (2026)](https://pubmed.ncbi.nlm.nih.gov/42040496/) | Sarcoid reaction and sarcoidosis mimicking recurrence after PDAC | F |
| 2026-04-06 | [Joseph (2026)](https://pubmed.ncbi.nlm.nih.gov/42130529/) | Hepatic artery bypass during Whipple surgery | F |
| 2026-03-30 | [Rohlfing (2026)](https://pubmed.ncbi.nlm.nih.gov/41913057/) | ctDNA; MSI-high and NTRK1 | F |
| 2026-03-26 | [Florou (2026)](https://pubmed.ncbi.nlm.nih.gov/42037923/) | Long survival after conversion surgery | F |
| 2026-03-23 | [Phillipi (2026)](https://pubmed.ncbi.nlm.nih.gov/41958944/) | Testicular and spermatic metastases | F |
| 2026-03-18 | [Abgral (2026)](https://pubmed.ncbi.nlm.nih.gov/41930113/) | Sustained metabolic complete response to FOLFIRINOX by LAFOV PET | F |
| 2026-03-18 | [Cao (2026)](https://pubmed.ncbi.nlm.nih.gov/41930206/) | Multimodal therapy for liver metastases | F |
| 2026-03-15 | [Tao (2026)](https://www.wjgnet.com/1948-5204/full/v18/i3/116436.htm) | PRSS1 hereditary pancreatitis followed by PDAC | F |
| 2026-03-11 | [Dahshan (2026)](https://pubmed.ncbi.nlm.nih.gov/41916126/) | Concurrent ischemic stroke, pulmonary embolism and hemorrhagic brain metastasis | A |
| 2026-03-10 | [Savelli (2026)](https://pubmed.ncbi.nlm.nih.gov/41884223/) | Incidental PDAC on PSMA PET in recurrent prostate cancer | F |
| 2026-03-06 | [Avendaño (2026)](https://pubmed.ncbi.nlm.nih.gov/41859043/) | Aggressive early-onset KRAS-wild-type PDAC | F |
| 2026-03-04 | [Arruda (2026)](https://pubmed.ncbi.nlm.nih.gov/42134092/) | Sequential TIL therapy | A |
| 2026-03-03 | [Filippo (2026)](https://pubmed.ncbi.nlm.nih.gov/41938463/) | Pancreatic cancer surgery in situs inversus totalis | F |
| 2026-03-02 | [Bogdani (2026)](https://bammjournal.org/index.php/bamm/article/view/8) | BRCA2/PD-L1; multimodal precision treatment | F |
| 2026-02-27 | [Driouich (2026)](https://pubmed.ncbi.nlm.nih.gov/41763179/) | Delayed retinal toxicity after SBP-101 and gemcitabine/nab-paclitaxel | A |
| 2026-02-23 | [Enzler (2026)](https://pubmed.ncbi.nlm.nih.gov/41809833/) | Anti-LIF therapy for recurrence | F |
| 2026-02-19 | [Geng (2026)](https://pubmed.ncbi.nlm.nih.gov/41709255/) | PTCD-stent complex for malignant afferent-loop obstruction | F |
| 2026-02-18 | [Yoshida (2026)](https://pubmed.ncbi.nlm.nih.gov/41708085/) | Leukocytoclastic vasculitis and E. coli abscess | F |
| 2026-02-09 | [Ma (2026)](https://pubmed.ncbi.nlm.nih.gov/41797461/) | BRAF V600E and germline BRCA2 | F |
| 2026-02-03 | [Rowika (2026)](https://pubmed.ncbi.nlm.nih.gov/41837106/) | Marked main-duct dilation | F |
| 2026-02-02 | [Inada (2026)](https://pubmed.ncbi.nlm.nih.gov/41798502/) | Recurrent chemotherapy-associated acute pancreatitis | F |
| 2026-02-01 | [Goto (2026)](https://pubmed.ncbi.nlm.nih.gov/41621884/) | Warm autoimmune hemolytic anemia | F |
| 2026-01-28 | [Schaefer (2026)](https://pubmed.ncbi.nlm.nih.gov/41592797/) | Pancreas/liver resection; small series plus NCDB | F |
| 2026-01-21 | [Blanco (2026)](https://pubmed.ncbi.nlm.nih.gov/41566130/) | Artery-first SMA divestment for modified Appleby surgery | A |
| 2026-01-21 | [Yang (2026)](https://pubmed.ncbi.nlm.nih.gov/41646856/) | BRICS treatment for pMMR disease | F |
| 2026-01-20 | [Addeo (2026)](https://pubmed.ncbi.nlm.nih.gov/41559467/) | Left-to-right pancreaticoduodenectomy for vascular encasement | A |
| 2026-01-16 | [Takami (2026)](https://pubmed.ncbi.nlm.nih.gov/41555853/) | Multiple gastric needle-tract metastases after EUS tissue acquisition | F |
| 2026-01-14 | [Mori (2026)](https://pubmed.ncbi.nlm.nih.gov/41533278/) | Painful penile erection from PDAC metastasis | F |
| 2026-01-09 | [Yan (2026)](https://pubmed.ncbi.nlm.nih.gov/41584587/) | AK112 with chemotherapy | F |
| 2026-01-06 | [Masuda (2026)](https://pubmed.ncbi.nlm.nih.gov/41509073/) | Three hepatectomies and eight-year PDAC survival | F |

### 2026 — publication day or first-online date unresolved

| Publication date | First author and year | Case subject | Access |
|---|---|---|---|
| 2026-09/10 (issue; exact day unresolved) | [Garcias (2026)](https://pubmed.ncbi.nlm.nih.gov/42886975/) | Modified Appleby with laparoscopic aortohepatic bypass | F |

### 2025 — dated records, newest first

| Publication date | First author and year | Case subject | Access |
|---|---|---|---|
| 2025-12-30 | [Yokoyama (2025)](https://pubmed.ncbi.nlm.nih.gov/41625874/) | Separate PDAC and intrahepatic cholangiocarcinoma | F |
| 2025-12-26 | [Kuroda (2025)](https://pubmed.ncbi.nlm.nih.gov/41459398/) | Needle-tract seeding after transgastric EUS-FNA | F |
| 2025-12-25 | [Kawanishi (2025)](https://pubmed.ncbi.nlm.nih.gov/41443858/) | IPMN-associated PDAC mimicking autoimmune pancreatitis | F |
| 2025-12-22 | [Wang (2025)](https://pubmed.ncbi.nlm.nih.gov/41428813/) | PDAC surrounded by IgG4-related autoimmune pancreatitis on FAPI imaging | A |
| 2025-12-22 | [Yajima (2025)](https://pubmed.ncbi.nlm.nih.gov/41515531/) | Rapid liquid biopsy and automated NGS | F |
| 2025-12-16 | [Birhiray (2025)](https://pubmed.ncbi.nlm.nih.gov/41473825/) | BRIP1/ATM mutations and olaparib maintenance | F |
| 2025-12-14 | [Assi (2025)](https://pubmed.ncbi.nlm.nih.gov/41392545/) | RET fusion identified by liquid biopsy and selpercatinib | A |
| 2025-11-26 | [Zhao (2025)](https://pubmed.ncbi.nlm.nih.gov/41321873/) | Trametinib/nintedanib; fatal hemorrhage | F |
| 2025-11-21 | [Mohamed (2025)](https://pubmed.ncbi.nlm.nih.gov/41278069/) | CA19-9 biochemical pseudoprogression | F |
| 2025-11-18 | [Ubuka (2025)](https://pubmed.ncbi.nlm.nih.gov/41306754/) | Longitudinal multidisciplinary and palliative care with sustained quality of life | F |
| 2025-11-17 | [Imamura (2025)](https://pubmed.ncbi.nlm.nih.gov/41247601/) | Stapled portal/SMV wedge resection | A |
| 2025-10-31 | [Bayat (2025)](https://pubmed.ncbi.nlm.nih.gov/41323041/) | Continued PDAC regression after chemotherapy cessation | F |
| 2025-10-28 | [Aslani (2025)](https://pubmed.ncbi.nlm.nih.gov/41229506/) | Two KRAS G12C cases receiving garsorasib [series] | F |
| 2025-10-28 | [Chen (2025)](https://pubmed.ncbi.nlm.nih.gov/41229501/) | Metachronous PDAC after HER2-positive breast cancer | F |
| 2025-10-24 | [Matsumoto (2025)](https://pubmed.ncbi.nlm.nih.gov/41323441/) | Needle-tract seeding after EUS-FNA | F |
| 2025-10-22 | [Takahashi (2025)](https://pubmed.ncbi.nlm.nih.gov/41220799/) | Peritoneal metastasis; seven-year conversion survival | F |
| 2025-10-21 | [Pahl (2025)](https://pubmed.ncbi.nlm.nih.gov/41120797/) | PD-1 inhibition response in MMR-deficient but microsatellite-stable PDAC | F |
| 2025-10-17 | [Zheng (2025)](https://pubmed.ncbi.nlm.nih.gov/41179667/) | Complete remission after multimodal treatment of recurrence | F |
| 2025-10-14 | [Norose (2025)](https://pubmed.ncbi.nlm.nih.gov/41085025/) | PRSS1-associated hereditary pancreatitis without high-grade PanIN | A |
| 2025-10-13 | [Tsuji (2025)](https://pubmed.ncbi.nlm.nih.gov/41158705/) | Liver metastasectomy preceding pancreatic resection | F |
| 2025-10-08 | [Thiyagarajan (2025)](https://pubmed.ncbi.nlm.nih.gov/41058310/) | Whistal surgery; three PDAC cases in mixed series | A |
| 2025-09-30 | [Tang (2025)](https://pubmed.ncbi.nlm.nih.gov/41098733/) | Cadonilimab/nimotuzumab plus chemotherapy; TMB-high PDAC | F |
| 2025-09-30 | [Yagi (2025)](https://pubmed.ncbi.nlm.nih.gov/41058885/) | BRCA2 metastatic PDAC conversion surgery after olaparib | F |
| 2025-09-29 | [Fong (2025)](https://pubmed.ncbi.nlm.nih.gov/41023548/) | Robotic pancreaticoduodenectomy with portomesenteric venous reconstruction | A |
| 2025-09-19 | [Leonhardt (2025)](https://pubmed.ncbi.nlm.nih.gov/41052078/) | Superior mesenteric artery resection | A |
| 2025-09-16 | [Einama (2025)](https://pubmed.ncbi.nlm.nih.gov/40956494/) | Carbohydrate-restriction observation in recurrent PDAC | F |
| 2025-09-15 | [Alomar (2025)](https://pubmed.ncbi.nlm.nih.gov/41103845/) | IGF-2-related non-islet-cell tumor hypoglycemia in PDAC | F |
| 2025-09-12 | [Nakagawa (2025)](https://pubmed.ncbi.nlm.nih.gov/40938534/) | Colitis and CMV enteritis after Whipple surgery | F |
| 2025-09-11 | [Huang (2025)](https://pubmed.ncbi.nlm.nih.gov/41210441/) | Adjusted gemcitabine/S-1 and prolonged survival | F |
| 2025-08-28 | [De Rosa (2025)](https://pubmed.ncbi.nlm.nih.gov/40875165/) | Preserving an EUS gastrojejunostomy stent during curative surgery | A |
| 2025-08-24 | [Kumar (2025)](https://pubmed.ncbi.nlm.nih.gov/40857885/) | Modified Appleby operation using variant hepatic and gastric perfusion | F |
| 2025-08-18 | [Sakata (2025)](https://pubmed.ncbi.nlm.nih.gov/40824585/) | Focal pancreatic atrophy preceding invasive PDAC | S |
| 2025-08-13 | [Dong (2025)](https://pubmed.ncbi.nlm.nih.gov/40901037/) | Efgartigimod for checkpoint-related neuropathy and cardiomyopathy | F |
| 2025-08-08 | [Taguchi (2025)](https://pubmed.ncbi.nlm.nih.gov/40861337/) | Opposite outcomes after neoadjuvant gemcitabine/S-1 [series] | F |
| 2025-08-01 | [Türker (2025)](https://pubmed.ncbi.nlm.nih.gov/40779469/) | Durable pembrolizumab complete response in MSI-high advanced PDAC | A |
| 2025-07-27 | [Yan (2025)](https://pubmed.ncbi.nlm.nih.gov/40747229/) | Molecular tumor boards in pancreatic cancer with liver metastasis: A case report | F |
| 2025-07-25 | [Zhang (2025)](https://pubmed.ncbi.nlm.nih.gov/40725921/) | Pancreaticoduodenectomy with en bloc celiac-axis resection | F |
| 2025-07-15 | [Kojima (2025)](https://pubmed.ncbi.nlm.nih.gov/40673001/) | PDAC mimicking autoimmune-pancreatitis relapse; two cases [series] | F |
| 2025-06-30 | [Bonilla (2025)](https://pubmed.ncbi.nlm.nih.gov/40741546/) | Stage IV PDAC treated with chemotherapy, liver ablation and pancreatic SBRT | F |
| 2025-06-26 | [Zou (2025)](https://pubmed.ncbi.nlm.nih.gov/40671764/) | Pancreaticojejunal stent perforation after PDAC surgery | F |
| 2025-06-25 | [Suzuki (2025)](https://pubmed.ncbi.nlm.nih.gov/40589556/) | Synchronous pancreatic tail and distal bile duct primaries | F |
| 2025-06-13 | [Malaspina (2025)](https://pubmed.ncbi.nlm.nih.gov/40558295/) | Male MCN series; one invasive tubular cancer of two | F |
| 2025-06-12 | [Fremal (2025)](https://pubmed.ncbi.nlm.nih.gov/40655042/) | Long survival on liposomal irinotecan plus capecitabine with liver-directed therapy | F |
| 2025-06-10 | [Sugumar (2025)](https://pubmed.ncbi.nlm.nih.gov/40492845/) | Immunotherapy responders; 9 PDAC among 14 cancers [series] | F |
| 2025-06-07 | [Hiura (2025)](https://pubmed.ncbi.nlm.nih.gov/40496197/) | Median arcuate ligament syndrome and arterial reconstruction during PDAC surgery | F |
| 2025-05-29 | [Geng (2025)](https://pubmed.ncbi.nlm.nih.gov/40437412/) | Liver abscess after biliary stenting; nine patients [series] | F |
| 2025-05-26 | [Patel (2025)](https://pubmed.ncbi.nlm.nih.gov/40418431/) | Germline RB1 variant and somatic second hit in PDAC | A |
| 2025-05-23 | [Burg (2025)](https://pubmed.ncbi.nlm.nih.gov/40419916/) | GAD65-associated paraneoplastic transverse myelitis | F |
| 2025-05-16 | [Ko (2025)](https://pubmed.ncbi.nlm.nih.gov/40377880/) | Intraduodenal wall recurrence eleven years after resection | F |
| 2025-05-15 | [Khasawneh (2025)](https://pubmed.ncbi.nlm.nih.gov/40710860/) | NALIRIFOX in an 81-year-old | F |
| 2025-05-09 | [Kawajiri (2025)](https://pubmed.ncbi.nlm.nih.gov/40491622/) | Two-stage resection of synchronous pancreatic and gastric cancers | F |
| 2025-05-08 | [Gapizov (2025)](https://pubmed.ncbi.nlm.nih.gov/40486350/) | Neoadjuvant therapy, SBRT and surgery | F |
| 2025-05-08 | [Zhao (2025)](https://pubmed.ncbi.nlm.nih.gov/40341577/) | Neoadjuvant pembrolizumab in MSI-high/dMMR PDAC | F |
| 2025-05-06 | [Liu (2025)](https://pubmed.ncbi.nlm.nih.gov/40486370/) | Dendritic-cell vaccines and NK-cell therapy in recurrence | F |
| 2025-05-01 | [Yang (2025)](https://pubmed.ncbi.nlm.nih.gov/40376004/) | Surufatinib/toripalimab guided by tumor immune architecture | F |
| 2025-04-25 | [Rodriguez (2025)](https://pubmed.ncbi.nlm.nih.gov/40291602/) | Two cases of solitary colonic PDAC metastasis [series] | F |
| 2025-04-24 | [Vornhülz (2025)](https://pubmed.ncbi.nlm.nih.gov/40273902/) | Somatic ATM R2034Ter PDAC and olaparib maintenance | S |
| 2025-04-21 | [Zhou (2025)](https://pubmed.ncbi.nlm.nih.gov/40267384/) | SBP-101-related retinal toxicity in two PDAC patients [series] | A |
| 2025-04-19 | [Mohiuddin (2025)](https://pubmed.ncbi.nlm.nih.gov/40390728/) | An Unexpected Twist: Sigmoid Volvulus Complicated by Peritoneal Metastases | F |
| 2025-04-12 | [Zhang (2025)](https://pubmed.ncbi.nlm.nih.gov/40228642/) | Atypical diagnostic findings on EUS | A |
| 2025-04-10 | [Rodon (2025)](https://pubmed.ncbi.nlm.nih.gov/40215596/) | NRG1-fusion afatinib cases from TAPUR [series] | F |
| 2025-04-04 | [Iliyas (2025)](https://pubmed.ncbi.nlm.nih.gov/40188696/) | Distal pancreatectomy with celiac axis resection and reconstruction | F |
| 2025-04-02 | [Shimamaki (2025)](https://pubmed.ncbi.nlm.nih.gov/40196210/) | Resection of postoperative PDAC dissemination and long survival | F |
| 2025-03-31 | [Dang (2025)](https://pubmed.ncbi.nlm.nih.gov/40164880/) | MSS/PD-L1-negative PDAC downstaging with chemoimmunotherapy | F |
| 2025-03-31 | [Oh (2025)](https://pubmed.ncbi.nlm.nih.gov/40231029/) | Trousseau syndrome with MI and pulmonary embolism | F |
| 2025-03-28 | [Vigié (2025)](https://pubmed.ncbi.nlm.nih.gov/40162000/) | EGFR exon 19 deletion; osimertinib in three cases [series] | F |
| 2025-03-24 | [Okabe (2025)](https://pubmed.ncbi.nlm.nih.gov/40126765/) | Portal-vein obstruction and ectopic varices | A |
| 2025-02-21 | [Antunes Santos (2025)](https://pubmed.ncbi.nlm.nih.gov/40125134/) | Invasive ductal carcinoma arising from IPMN | F |
| 2025-02-21 | [Safyan (2025)](https://pubmed.ncbi.nlm.nih.gov/40161544/) | Germline ATM-mutated recurrent PDAC with long survival after chemoradiation | F |
| 2025-02-05 | [Sato (2025)](https://pubmed.ncbi.nlm.nih.gov/39910028/) | Intraductal PDAC mimicking ITPN | F |
| 2025-01-27 | [Li (2025)](https://pubmed.ncbi.nlm.nih.gov/39872794/) | Neoadjuvant treatment and distal resection; eleven patients [series] | F |
| 2025-01-17 | [Touzmanian (2025)](https://pubmed.ncbi.nlm.nih.gov/39821544/) | Total pancreatectomy with celiac trunk resection and allograft revascularization | A |
| 2025-01-09 | [Shi (2025)](https://pubmed.ncbi.nlm.nih.gov/39786582/) | Metastatic remission after chemotherapy and resection | F |

### 2025 — publication day or first-online date unresolved

| Publication date | First author and year | Case subject | Access |
|---|---|---|---|
| 2025-12 (day unresolved) | [Arimitsu (2025)](https://pubmed.ncbi.nlm.nih.gov/41546317/) | Resection of isolated metachronous liver metastasis | A |
| 2025-12 (day unresolved) | [Hata (2025)](https://pubmed.ncbi.nlm.nih.gov/41546316/) | Long survival after recurrent PDAC | A |
| 2025-12 (day unresolved) | [Iino (2025)](https://pubmed.ncbi.nlm.nih.gov/41546347/) | Transfusion-free surgery; four cases [series] | A |
