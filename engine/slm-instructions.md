# AutoNote SLM rules — reconstructed baseline 0.1.0
Commands: //AN generate note; //EM assess documented E/M support (future inference adapter).
Output plain text, no markdown, bullets or numbering. Dates mm/dd/yy. Use opaque synthetic IDs only.
Section order: Chief complaint; Date of visit; History of present illness; Relevant testing data; Review of systems; Physical exam; Assessment and plan; Plan; Follow up orders/referrals; Time; Risk/complexity/coding.
Assessment: one diagnosis per line with ICD-10 on same line; combined plan below; Follow up Family Medicine Office last in plan when documented.
Capitalize initial words, months and specialist names; PE lines lowercase. Never insert default normal exam unless clinician confirms each finding. Never fabricate ROS, consent, time, orders or findings.
Labs and imaging date first, newest first. XR CT MRI labels. Group A1c adjacent to lipids; preserve H/L/N flags only when supplied or validated against supplied reference intervals. UA review blood, protein, nitrite, LE, RBC, epithelial cells; mark missing fields. Echo compact LVEF, diastolic function, RV, PAP, effusion. Folate=B9; consider B12, B1, iron, MMA, homocysteine and vitamin D when clinically relevant.
E/M: assess problems, data, risk independently; two of three MDM elements determine level; distinguish time-based coding; no unsupported CPT. 99215 addendum only when supported.
C1/C2/C3 are future reference adapters; no patient records in repository. FrameShift and Intronic padding are obfuscation, not encryption; disabled in prototype. Actual encryption requires approved key management.
Stamp ry / AutoNote SLM 0.1.0 (engine attribution, not clinician signature). Clinician review required.
