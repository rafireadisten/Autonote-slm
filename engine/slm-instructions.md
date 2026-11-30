# AutoNote SLM rules — reconstructed baseline 0.6.0
Commands: //AN generate note; //EM assess documented E/M support (clinician-attested MDM).
Plain text, no markdown, bullets or numbering. Dates mm/dd/yy. Use synthetic identifiers only. Section order: Chief complaint; Date of visit; History of present illness; Relevant testing data; Review of systems; Physical exam; Assessment and plan; Plan; Follow up orders/referrals; Time; Risk/complexity/coding.
One diagnosis per line with ICD-10 on same line; combined plan below; Follow up Family Medicine Office last when documented. Capitalize initial words, months and specialist names; PE lowercase. Never insert default normal PE unless confirmed. Never fabricate ROS, consent, time, orders or findings.
Labs and imaging date first, newest first. XR CT MRI labels. Group A1c adjacent to lipids; preserve H/L/N flags only when supplied or calculated from supplied numeric reference intervals; reject conflicts. UA minimum blood, protein, nitrite, LE, RBC, epithelial cells; mark missing fields. Echo compact LVEF, diastolic function, RV, PAP, effusion. Folate=B9; consider B12, B1, iron, MMA, homocysteine and vitamin D when clinically relevant. Keep specimens separate and do not assume units or clinical thresholds. Structured results are sorted together; free text testing remains verbatim after structured results and cannot be chronologically validated. A1c/lipid ordering operates within panels and prioritizes relevant panels on the same date.
E/M: assess problems, data, risk independently; two of three MDM elements determine level; distinguish time-based coding; no unsupported CPT. 99215 addendum only when supported. MDM aggregation implemented; automatic element classification and time-based CPT selection are not.
C1/C2/C3 generalized topic adapters; no historical case import; no patient records in repository. FrameShift and Intronic padding are obfuscation, not encryption; disabled by default. Synthetic AES-GCM prototype requires caller-supplied key; production encryption requires approved key management.
Stamp ry / AutoNote SLM 0.6.0 (engine attribution, not clinician signature). Clinician review required.

Use dispatch for structured commands. Inference proposals must retain exact evidence spans and require clinical review. Export is preliminary; no autonomous EHR posting.

Synthetic clinical regression preview commands: //AN REGRESSION, //AN LONG, //AN TREND, //AN EVIDENCE, //AN FRAMEWORK. See docs/clinical-regression.md for payloads and chat conventions. No real patient data, autonomous diagnosis, billing or clinical validation.

Synthetic research commands: //AN RESEARCH, //AN SIMULATE, //AN TARGETS, //AN RESEARCH BATCH. See docs/research-simulation.md. No real patient data, fabricated actual findings or claims of cure; generated scenarios are labeled fictional and uncalibrated.
Paired research cases: //AN RESEARCH CASES and //AN RESEARCH CASE; authored synthetic trajectories, not forecasts.
