import {manifest,series,parseRecord,timeline,trend,runClinicalRegression} from './clinical-regression.mjs';

export const clinicalCommands=['//an regression','//an long','//an trend','//an evidence','//an framework'];
export const framework={
 version:'clinical regression preview 0.1 / dataset v0.2',
 pipeline:['synthetic corpus','parse and validate IDs, dates and sections','as-of patient isolation','curated evidence anchors and exact numeric trends','pass/fail report; clinician review'],
 commands:[
 {command:'//AN REGRESSION',input:'synthetic:true, corpus',purpose:'Run fixed-fixture audit'},
 {command:'//AN LONG',input:'synthetic:true, corpus, patient, through',purpose:'List milestone metadata up to selected encounter'},
 {command:'//AN TREND',input:'synthetic:true, corpus, patient, through, metric',purpose:'Extract supported dated measurements with units and source excerpts'},
 {command:'//AN EVIDENCE',input:'synthetic:true, corpus, patient, through, claims:[{encounterId,section,quote}]',purpose:'Validate exact source excerpts and reject cross-patient/future citations'},
 {command:'//AN FRAMEWORK',input:'synthetic:true',purpose:'Show this guide'},
 {command:'//AN',input:'synthetic structured note',purpose:'Existing deterministic note draft'},
 {command:'//EM',input:'synthetic:true, patientType, problems, data, risk (each clinician-attested)',purpose:'Existing office/outpatient MDM candidate, not billing authorization'}
 ],
 limits:'Only fixed synthetic fixtures; not general clinical inference, medication reconciliation, semantic hallucination detection, PHI detection or clinical validation. //EM is office/outpatient only; no inpatient, ED, ICU or time-based CPT selection.'
};
export function loadRecords(corpus){
 return Object.keys(manifest).flatMap(patient=>parseRecord(patient,corpus?.[patient]));
}
export async function loadCorpus(readText){
 if(typeof readText!=='function')throw Error('Text loader required');
 return Object.fromEntries(await Promise.all(Object.keys(manifest).map(async patient=>[patient,await readText(new URL('../cases/synthetic/longitudinal-v0.2/'+patient+'_3Y_AN_SLM.txt',import.meta.url))])));
}
export const metricsFor=patient=>series.filter(s=>'AN-SYN-'+s[0]===patient).map(s=>s[1]);
export function clinicalDispatch(command,payload){
 if(payload?.synthetic!==true)throw Error('Synthetic input required');
 if(command==='//an framework')return framework;
 if(command==='//an regression')return runClinicalRegression(payload.corpus);
 // Refuse unvalidated fixtures before showing any timeline or quote.
 const audit=runClinicalRegression(payload.corpus);
 if(audit.status!=='pass')throw Error('Fixture regression failed; inspect //AN REGRESSION');
 const records=loadRecords(payload.corpus);
 const {patient,through}=payload;
 const prior=timeline(records,patient,through);
 const caveat='Selected encounter sequence, not real-time availability. Later or undated results require review; no clinical inference.';
 if(command==='//an long')return {synthetic:true,patient,through,encounters:prior.map(r=>({id:r.id,date:r.date,setting:r.sections['Clinical environment'],chiefComplaint:r.sections['Chief complaint']})),caveat};
 if(command==='//an trend')return {synthetic:true,patient,through,metric:payload.metric,measurements:trend(records,patient,payload.metric,through),caveat};
 if(command==='//an evidence'){
  if(!Array.isArray(payload.claims)||!payload.claims.length||payload.claims.length>100)throw Error('Provide 1–100 source claims');
  const results=payload.claims.map(c=>{
   const r=prior.find(x=>x.id===c?.encounterId);
   if(!r)return {status:'fail',reason:'Unknown, other patient, or future encounter'};
   if(typeof c.section!=='string'||!Object.hasOwn(r.sections,c.section)||typeof c.quote!=='string'||!c.quote.trim())return {status:'fail',reason:'Section and nonempty exact quote required'};
   // The E10 culture was recorded retrospectively with unknown report time.
   if(r.id==='AN-SYN-GI-005-E10'&&['HPI','Relevant testing data','Assessment and plan','Plan'].includes(c.section)&&prior.at(-1).sequence<11)return {status:'fail',reason:'Retrospective/undated information: use a later documented milestone'};
   if(!r.sections[c.section].includes(c.quote))return {status:'fail',reason:'Quote not found in source section'};
   return {status:'pass',encounterId:r.id,section:c.section,quote:c.quote};
  });
  return {synthetic:true,status:results.every(r=>r.status==='pass')?'pass':'fail',results,requiresReview:true,caveat:'Exact quote support does not establish clinical truth or entailment. '+caveat};
 }
 throw Error('Unsupported clinical command');
}
