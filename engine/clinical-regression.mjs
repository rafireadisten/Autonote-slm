// Deterministic educational fixture audit, not a clinical decision system.
export const manifest={
  "AN-SYN-CARD-001": "11/30/26 12/02/26 12/04/26 12/11/26 01/15/27 03/01/27 11/30/27 07/14/28 07/18/28 09/01/28 11/30/28 05/30/29 11/30/29",
  "AN-SYN-PULM-002": "11/30/26 12/01/26 12/03/26 12/09/26 03/01/27 06/01/27 11/30/27 04/18/28 04/21/28 07/20/28 11/30/28 05/30/29 11/30/29",
  "AN-SYN-NEURO-003": "11/30/26 12/01/26 12/05/26 12/12/26 12/22/26 01/26/27 03/30/27 06/30/27 11/30/27 05/30/28 11/30/28 05/30/29 11/30/29",
  "AN-SYN-ENDO-004": "11/30/26 12/01/26 12/03/26 12/04/26 12/11/26 03/01/27 11/30/27 08/16/28 08/19/28 11/30/28 05/30/29 11/30/29",
  "AN-SYN-GI-005": "11/30/26 12/01/26 12/02/26 12/04/26 12/05/26 12/18/26 01/15/27 11/30/27 09/12/28 09/12/28 09/16/28 10/15/28 11/30/28 05/30/29 11/30/29"
};
const fields=["Chief complaint","Date of visit","HPI","Relevant testing data","ROS","PE","Assessment and plan","Plan","Follow-up orders/referrals","Time","Risk/complexity/coding"];
const anchors=[
  [
    "CARD-001",
    1,
    "Assessment and plan",
    "Probable Takotsubo syndrome I51.81"
  ],
  [
    "CARD-001",
    1,
    "Plan",
    "individualize beta blockade"
  ],
  [
    "CARD-001",
    2,
    "Plan",
    "Start losartan 25 mg"
  ],
  [
    "CARD-001",
    6,
    "Assessment and plan",
    "recovered LV function"
  ],
  [
    "CARD-001",
    8,
    "Assessment and plan",
    "Recurrent Takotsubo syndrome"
  ],
  [
    "CARD-001",
    8,
    "Relevant testing data",
    "no obstructive culprit"
  ],
  [
    "CARD-001",
    13,
    "Plan",
    "not as proven recurrence prophylaxis"
  ],
  [
    "PULM-002",
    1,
    "Plan",
    "No reperfusion solely for RV dysfunction"
  ],
  [
    "PULM-002",
    3,
    "Plan",
    "10 mg PO BID"
  ],
  [
    "PULM-002",
    3,
    "Plan",
    "5 mg BID"
  ],
  [
    "PULM-002",
    6,
    "Plan",
    "Discontinue apixaban"
  ],
  [
    "PULM-002",
    7,
    "Assessment and plan",
    "History of PE Z86.711"
  ],
  [
    "PULM-002",
    8,
    "Plan",
    "Resume therapeutic anticoagulation"
  ],
  [
    "PULM-002",
    9,
    "Plan",
    "verify initial phase dates"
  ],
  [
    "PULM-002",
    10,
    "Plan",
    "Continue apixaban 5 mg BID"
  ],
  [
    "PULM-002",
    13,
    "Assessment and plan",
    "no demonstrated CTEPH"
  ],
  [
    "NEURO-003",
    1,
    "Plan",
    "IVIG 0.4 g/kg/day for five days"
  ],
  [
    "NEURO-003",
    2,
    "Clinical environment",
    "Neurologic ICU"
  ],
  [
    "NEURO-003",
    2,
    "Plan",
    "Elective intubation"
  ],
  [
    "NEURO-003",
    3,
    "Plan",
    "No routine second IVIG"
  ],
  [
    "NEURO-003",
    4,
    "HPI",
    "extubated"
  ],
  [
    "NEURO-003",
    7,
    "Plan",
    "Gabapentin 100 mg PO TID"
  ],
  [
    "NEURO-003",
    11,
    "Plan",
    "Reduce gabapentin to 100 mg nightly"
  ],
  [
    "NEURO-003",
    13,
    "Assessment and plan",
    "stable residual sensory neuropathy"
  ],
  [
    "ENDO-004",
    1,
    "Plan",
    "Immediate hydrocortisone 100 mg IV"
  ],
  [
    "ENDO-004",
    1,
    "Plan",
    "Do not delay therapy for testing"
  ],
  [
    "ENDO-004",
    1,
    "Relevant testing data",
    "aldosterone pending"
  ],
  [
    "ENDO-004",
    3,
    "HPI",
    "Anti-21-hydroxylase Ab positive"
  ],
  [
    "ENDO-004",
    4,
    "Plan",
    "fludrocortisone 0.1 mg PO daily"
  ],
  [
    "ENDO-004",
    4,
    "Plan",
    "Emergency injection kit"
  ],
  [
    "ENDO-004",
    8,
    "Plan",
    "Immediate hydrocortisone 100 mg IV"
  ],
  [
    "ENDO-004",
    8,
    "Plan",
    "closely monitor Na correction"
  ],
  [
    "ENDO-004",
    12,
    "Assessment and plan",
    "stable on replacement"
  ],
  [
    "GI-005",
    1,
    "Assessment and plan",
    "possible passed or retained CBD stone"
  ],
  [
    "GI-005",
    1,
    "Plan",
    "no prophylactic antibiotics"
  ],
  [
    "GI-005",
    2,
    "Plan",
    "Therapeutic ERCP"
  ],
  [
    "GI-005",
    4,
    "HPI",
    "laparoscopic cholecystectomy completed"
  ],
  [
    "GI-005",
    9,
    "Plan",
    "IV antibiotics and resuscitation; urgent biliary decompression"
  ],
  [
    "GI-005",
    9,
    "Assessment and plan",
    "no demonstrated recurrent pancreatitis"
  ],
  [
    "GI-005",
    10,
    "Relevant testing data",
    "reporting date and susceptibility panel not supplied"
  ],
  [
    "GI-005",
    11,
    "Plan",
    "agent/duration not supplied"
  ],
  [
    "GI-005",
    15,
    "Assessment and plan",
    "no demonstrated chronic pancreatitis"
  ]
];
export const series=[
  [
    "CARD-001",
    "LVEF",
    "LVEF\\s+(\\d+(?:\\.\\d+)?)%",
    [
      [
        1,
        40
      ],
      [
        3,
        48
      ],
      [
        5,
        58
      ],
      [
        6,
        62
      ],
      [
        7,
        61
      ],
      [
        8,
        34
      ],
      [
        9,
        45
      ],
      [
        10,
        57
      ],
      [
        11,
        60
      ],
      [
        13,
        61
      ]
    ],
    "%"
  ],
  [
    "PULM-002",
    "PASP",
    "PASP\\s+(?:approximately\\s+)?(\\d+(?:\\.\\d+)?)\\s+mmHg",
    [
      [
        1,
        54
      ],
      [
        5,
        39
      ],
      [
        6,
        29
      ],
      [
        8,
        48
      ],
      [
        10,
        33
      ],
      [
        13,
        28
      ]
    ],
    "mmHg"
  ],
  [
    "NEURO-003",
    "FVC",
    "FVC\\s+(\\d+(?:\\.\\d+)?)\\s+L",
    [
      [
        2,
        1.44
      ],
      [
        4,
        2.65
      ]
    ],
    "L"
  ],
  [
    "NEURO-003",
    "GBS disability score",
    "GBS disability score\\s+(\\d+)",
    [
      [
        5,
        4
      ],
      [
        6,
        3
      ],
      [
        7,
        2
      ],
      [
        8,
        1
      ],
      [
        13,
        1
      ]
    ],
    "score"
  ],
  [
    "ENDO-004",
    "Na",
    "\\bNa\\s+(\\d+(?:\\.\\d+)?)\\s+mmol/L",
    [
      [
        1,
        123
      ],
      [
        2,
        129
      ],
      [
        3,
        135
      ],
      [
        4,
        137
      ],
      [
        6,
        138
      ],
      [
        7,
        139
      ],
      [
        8,
        126
      ],
      [
        9,
        136
      ],
      [
        10,
        138
      ],
      [
        12,
        139
      ]
    ],
    "mmol/L"
  ],
  [
    "ENDO-004",
    "K",
    "\\bK\\s+(\\d+(?:\\.\\d+)?)\\s+mmol/L",
    [
      [
        1,
        5.5
      ],
      [
        2,
        4.8
      ],
      [
        3,
        4.4
      ],
      [
        4,
        4.3
      ],
      [
        6,
        4.2
      ],
      [
        7,
        4.1
      ],
      [
        8,
        5.8
      ],
      [
        9,
        4.4
      ],
      [
        10,
        4.2
      ],
      [
        12,
        4.3
      ]
    ],
    "mmol/L"
  ],
  [
    "GI-005",
    "total bilirubin",
    "total bilirubin\\s+(\\d+(?:\\.\\d+)?)\\s+mg/dL",
    [
      [
        1,
        2.7
      ],
      [
        2,
        3.8
      ],
      [
        3,
        1.8
      ],
      [
        5,
        0.9
      ],
      [
        7,
        0.7
      ],
      [
        9,
        5.6
      ],
      [
        11,
        1.4
      ],
      [
        12,
        0.8
      ],
      [
        15,
        0.6
      ]
    ],
    "mg/dL"
  ]
];
function dateKey(s){const m=/^(\d\d)\/(\d\d)\/(\d\d)$/.exec(s);if(!m)throw Error("Invalid date "+s);const d=new Date(Date.UTC(2000+Number(m[3]),Number(m[1])-1,Number(m[2])));if(d.getUTCMonth()+1!==+m[1]||d.getUTCDate()!==+m[2])throw Error("Invalid calendar date "+s);return d.toISOString().slice(0,10);}

function encounterId(patient,n){return patient+"-E"+String(n).padStart(2,"0");}

function parseRecord(patient,source){if(!Object.hasOwn(manifest,patient)||typeof source!=="string"||!source.includes("SYNTHETIC EDUCATIONAL DATA ONLY"))throw Error("Only known synthetic records accepted");const blocks=source.replace(/\r\n/g,"\n").split(/^SYNTHETIC ENCOUNTER — /m).slice(1);if(!blocks.length)throw Error("No encounters");return blocks.map((raw,i)=>{const lines=raw.trim().split("\n"),id=lines[0];if(id!==encounterId(patient,i+1)||lines[1]!=="Synthetic patient ID "+patient||!lines[2]?.startsWith("Clinical environment: "))throw Error("Identity/order mismatch "+id);const end=lines.indexOf("Draft — clinician review required");if(end<0||!lines[end+1]?.includes("dataset v0.2")||lines.slice(end+2).some(x=>x.trim()))throw Error("Draft marker/trailing content "+id);let cursor=3;const values={"Clinical environment":lines[2].slice("Clinical environment: ".length)};for(let j=0;j<fields.length;j++){const f=fields[j],pos=lines.indexOf(f,cursor);if(pos<0||lines.slice(cursor,pos).some(x=>x.trim()))throw Error("Missing/misordered section "+id+" "+f);const next=j===fields.length-1?end:lines.indexOf(fields[j+1],pos+1);if(next<0)throw Error("Missing next section "+id+" "+f);const value=lines.slice(pos+1,next).join("\n").trim();if(!value||value.split("\n").some(x=>fields.includes(x)))throw Error("Empty/duplicated section "+id+" "+f);values[f]=value;cursor=next;}const date=values["Date of visit"],iso=dateKey(date);return {id,patient,date,iso,sequence:i+1,sections:values};});}

function timeline(records,patient,through){if(!Object.hasOwn(manifest,patient)||!Array.isArray(records))throw Error("Known patient required");const mine=records.filter(r=>r.patient===patient);const cut=mine.find(r=>r.id===through);if(!cut)throw Error("Known encounter cutoff required");return mine.filter(r=>r.sequence<=cut.sequence&&r.iso<=cut.iso);}

function trend(records,patient,metric,through){const spec=series.find(s=>"AN-SYN-"+s[0]===patient&&s[1]===metric);if(!spec)throw Error("Unknown metric");return timeline(records,patient,through).flatMap(r=>{const text=r.sections["Relevant testing data"];const matches=[...text.matchAll(new RegExp(spec[2],"gi"))];if(matches.length>1)throw Error("Ambiguous metric "+r.id);return matches.map(m=>({id:r.id,date:r.date,value:Number(m[1]),unit:spec[4],evidence:m[0]}));});}

function runClinicalRegression(corpus){const checks=[],records=[];const check=(category,label,fn)=>{try{const value=fn();if(value===false)throw Error("Expected condition not met");checks.push({category,label,status:"pass"});}catch(e){checks.push({category,label,status:"fail",detail:String(e.message||e)});}};for(const [patient,dates] of Object.entries(manifest)){let rows;check("identity/format",patient+" parse",()=>{rows=parseRecord(patient,corpus?.[patient]);records.push(...rows);});if(!rows)continue;check("chronology",patient+" expected dates and count",()=>JSON.stringify(rows.map(r=>r.date))===JSON.stringify(dates.split(" ")));for(const r of rows){check("temporal",r.id+" historical facts and draft time",()=>{for(const field of ["HPI","Relevant testing data","ROS","PE","Assessment and plan"]){for(const d of r.sections[field].match(/\b\d\d\/\d\d\/\d\d\b/g)||[])if(dateKey(d)>r.iso)throw Error("Future dated fact "+d);}if(!/not documented/i.test(r.sections.Time))throw Error("Unexpected time assertion");if(/\b992\d\d\b|\b994\d\d\b|\b993\d\d\b|\b9929[12]\b/.test(r.sections["Risk/complexity/coding"]))throw Error("Unexpected CPT");return true;});check("isolation",r.id+" as-of selection",()=>{const prior=timeline(records,patient,r.id);return prior.length===r.sequence&&prior.every(x=>x.patient===patient&&x.sequence<=r.sequence)&&prior.at(-1)?.id===r.id;});}}
check("identity/format","Exactly 66 distinct encounters across five patients",()=>records.length===66&&new Set(records.map(r=>r.id)).size===66&&new Set(records.map(r=>r.patient)).size===5);
for(const [short,n,field,expected] of anchors){const id=encounterId("AN-SYN-"+short,n);check("clinical anchor",id+" "+field+" contains "+expected,()=>records.find(r=>r.id===id)?.sections[field]?.includes(expected)===true);}
for(const [short,metric,pattern,expected] of series){const patient="AN-SYN-"+short;check("trend",patient+" "+metric+" exact sequence/units",()=>{const values=trend(records,patient,metric,encounterId(patient,manifest[patient].split(" ").length)).map(r=>[Number(r.id.slice(-2)),r.value]);if(JSON.stringify(values)!==JSON.stringify(expected))throw Error("Actual "+JSON.stringify(values));return true;});}
check("temporal","Same-day GI admission excludes subsequent procedure/culture",()=>timeline(records,"AN-SYN-GI-005","AN-SYN-GI-005-E09").every(r=>r.id!=="AN-SYN-GI-005-E10"));
const failed=checks.filter(c=>c.status==="fail").length;return {synthetic:true,status:failed?"fail":"pass",encounters:records.length,passed:checks.length-failed,failed,checks,limitations:"Deterministic fixture checks only; no general medical reasoning, semantic hallucination detection, billing or clinical validation. Undated later culture result is not as-of verified."};}
export {parseRecord,timeline,trend,runClinicalRegression};
