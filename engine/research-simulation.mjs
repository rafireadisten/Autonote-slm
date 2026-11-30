import {formatNote} from './formatter.mjs';
export const version='research simulation preview 0.1';
const ids=['PDAC','GBM','HTN','MDS','KTX','HNSCC','RCC','RESP','STROKE','MEL','CTD','IEM','GEN','BONE','UI'];
const dates=['2026-11-30','2026-12-07','2027-02-28','2027-05-30','2027-11-30','2028-05-30','2028-08-30','2028-11-30'];
export const trajectories=['stable-metric','deterioration','fluctuation','early-stop'];
const limitation='Illustrative synthetic scenarios only. Values are author-designed ranges, not literature-calibrated distributions. No predicted benefit, risk, comparative efficacy, survival probability or cure. No experimental administration. Specialist review and prospective evidence required.';
const gates=['Primary-source extraction and independent specialist review','Specify eligibility, clinical equipoise, comparator and validated endpoints','Assess feasibility, confounding, competing risks and safety monitoring','Ethics/IRB and regulatory review where applicable; prospective registration before recruitment','Independent empirical validation; no simulated effect treated as evidence'];
const precisionByUnit={'points':0,'mmHg':0,'kg':0,'10^9/L':0,'% predicted':0,'U/L':0,'ng/mL':0,'µmol/L':0,'0–10':0,'episodes/day':0,'mg/dL':1};
export async function loadResearchCatalog(readText){
 const raw=await readText(new URL('../cases/research/cohorts-v0.1.json',import.meta.url));
 return validateCatalog(JSON.parse(raw));
}
export function validateCatalog(catalog){
 if(!Array.isArray(catalog)||catalog.length!==ids.length||new Set(catalog.map(c=>c?.id)).size!==ids.length||ids.some(id=>!catalog.some(c=>c.id===id)))throw Error('Expected all 15 unique synthetic cohorts');
 for(const c of catalog){
  for(const key of ['id','title','specialty','chief','baseline','gap','care','target','diagnosticQuestion','treatmentQuestion','outcomes','safety','deterioration','review'])if(typeof c[key]!=='string'||!c[key].trim())throw Error('Missing cohort field '+key);
  if(!Number.isInteger(c.age)||c.age<18||c.age>100)throw Error('Invalid synthetic adult age');
  if(!c.metric||typeof c.metric.name!=='string'||!Object.hasOwn(precisionByUnit,c.metric.unit))throw Error('Invalid metric');
  for(const band of ['initial','stable','worse']){const b=c.metric[band];if(!Array.isArray(b)||b.length!==2||!b.every(Number.isFinite)||b[0]<0||b[1]<b[0]||b[1]>1e6)throw Error('Invalid illustrative bounds');}
  if(!Array.isArray(c.sources)||!c.sources.length||c.sources.some(s=>typeof s.title!=='string'||typeof s.url!=='string'||!s.url.startsWith('https://')))throw Error('Missing background sources');
  if(!c.metric.boundsType?.includes('illustrative')||!c.review.includes('pending'))throw Error('Review status or bounds disclosure missing');
 }
 return catalog;
}
function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function draw(random,bounds,precision){const scale=10**precision,lo=Math.ceil(bounds[0]*scale),hi=Math.floor(bounds[1]*scale);return (lo+Math.floor(random()*(hi-lo+1)))/scale;}
function checkInput(p){if(p?.synthetic!==true)throw Error('Synthetic use only');if(Object.keys(p).some(k=>!['synthetic','catalog','cohort','seed','trajectory','count'].includes(k)))throw Error('Unsupported input; do not submit real patient data or efficacy assumptions');return validateCatalog(p.catalog);}
export function researchTargets(c){
 const [diagnosticI,diagnosticC]=c.diagnosticQuestion.split(' versus ');
 const [treatmentI,treatmentC]=c.treatmentQuestion.split(' versus ');
 const common={population:c.title,review:'unverified hypothesis; no claim of benefit',time:'Protocol-specific; up to 24 months if feasible',safety:c.safety,backgroundSources:c.sources,gates};
 return [
 {...common,id:c.id+'-DX-01',kind:'diagnostic',question:c.diagnosticQuestion,intervention:diagnosticI,comparator:diagnosticC||'Prespecified standard diagnostic pathway',outcome:'Time to adjudicated diagnosis; diagnostic accuracy where appropriate; impact on clinical decisions',design:'Prospective paired diagnostic accuracy or comparative pathway study; blinded reference adjudication where feasible',referenceStandard:'Disease-specific accepted reference standard; prespecify and validate before study',target:c.target},
 {...common,id:c.id+'-TX-01',kind:'treatment',question:c.treatmentQuestion,intervention:treatmentI,comparator:treatmentC||'Prespecified appropriate standard care',outcome:c.outcomes,design:'Prospective controlled study where equipoise and feasibility permit; otherwise registry or feasibility study',target:c.target}
 ];
}
export function simulate(p){
 const catalog=checkInput(p),c=catalog.find(x=>x.id===p.cohort);
 if(!c)throw Error('Unknown cohort');
 const seed=p.seed??20261130,trajectory=p.trajectory??'fluctuation';
 if(!Number.isSafeInteger(seed)||seed<0||seed>4294967295||!trajectories.includes(trajectory))throw Error('Invalid seed or trajectory');
 const random=rng(seed),patient='SYN-R-'+c.id+'-'+seed+'-'+trajectory.toUpperCase();
 const bands={ 'stable-metric':['initial','initial','stable','stable','stable','stable','stable','stable'],deterioration:['initial','initial','stable','stable','worse','worse','worse','worse'],fluctuation:['initial','initial','stable','stable','stable','worse','stable','worse'],'early-stop':['initial','initial','worse'] }[trajectory];
 const events=bands.map((band,i)=>{
  const date=dates[i],value=draw(random,c.metric[band],precisionByUnit[c.metric.unit]),id=patient+'-E'+String(i+1).padStart(2,'0');
  const setting=i===0?'Initial specialty assessment':i===1?'Diagnostic reassessment':band==='worse'?'Urgent reassessment; inpatient care if clinically indicated':'Outpatient follow-up';
  const status=i===0?'Baseline scenario':i===1?'Diagnostic data still require adjudication':band==='worse'?c.deterioration:'Metric in illustrative follow-up band; clinical response not established.';
  const clinicalPlan=i<=1?c.care:band==='worse'?'Urgent assessment of severity, alternative causes and reversible complications; '+c.care:'Review interval symptoms, function, safety and disease-specific response criteria. '+c.care;
  const note={synthetic:true,chiefComplaint:i===0?c.chief:setting,date,hpi:'Synthetic patient '+patient+'. '+(i===0?'Baseline age '+c.age+' years. '+c.baseline:status+' Baseline condition: '+c.title+'.')+' No actual encounter.',testing:date.slice(5,7)+'/'+date.slice(8,10)+'/'+date.slice(2,4)+' '+c.metric.name+' '+value+' '+c.metric.unit+' (synthetic scenario value; no clinical reference flag inferred).',assessment:c.title+' — educational scenario; diagnostic subtype and current disease status require adjudication.',plan:clinicalPlan+' Research interventions are hypotheses only; not administered. No clinical orders.',followup:c.specialty+' review proposed; follow-up timing depends on severity.',coding:'No billing or clinician attestation. '+limitation};
  return {id,patient,sequence:i+1,date,setting,metric:{name:c.metric.name,value,unit:c.metric.unit,band,bounds:c.metric[band]},status,clinicalPlan,note:formatNote(note)};
 });
 return {synthetic:true,version,patient,cohort:c.id,seed,trajectory,events,termination:trajectory==='early-stop'?'Observation stopped at month 3 by scenario design; reason unspecified, not a death or survival inference.':'Planned simulation horizon reached; not a survival inference.',backgroundSources:c.sources,limitations:limitation,requiresSpecialistReview:true};
}
export function researchDispatch(command,p){
 const catalog=checkInput(p);
 if(command==='//an research')return {synthetic:true,version,cohorts:catalog.map(c=>({id:c.id,title:c.title,clinicalGap:c.gap,target:c.target,review:c.review})),limitations:limitation};
 if(command==='//an targets'){
  const c=catalog.find(x=>x.id===p.cohort);if(!c)throw Error('Unknown cohort');return {synthetic:true,cohort:c.id,targets:researchTargets(c),limitations:limitation};
 }
 if(command==='//an simulate')return simulate(p);
 if(command==='//an research batch'){
  const count=p.count??1,seed=p.seed??20261130;
  if(!Number.isInteger(count)||count<1||count>10||!Number.isSafeInteger(seed)||seed<0||seed+count-1>4294967295)throw Error('Batch accepts 1–10 scenarios per cohort and valid seeds');
  return {synthetic:true,version,scenarios:catalog.flatMap(c=>Array.from({length:count},(_,i)=>simulate({synthetic:true,catalog,cohort:c.id,seed:seed+i,trajectory:p.trajectory??trajectories[i%trajectories.length]}))),limitations:limitation};
 }
 throw Error('Unsupported research command');
}
export const researchCommands=['//an research','//an targets','//an simulate','//an research batch'];
