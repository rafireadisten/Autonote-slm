import {formatNote} from './formatter.mjs';
export async function loadPairedCases(readText){return validatePairedCases(JSON.parse(await readText(new URL('../cases/research/paired-cases-v0.3.json',import.meta.url))));}
export function validatePairedCases(cases){
 if(!Array.isArray(cases)||cases.length!==30||new Set(cases.map(c=>c.id)).size!==30||new Set(cases.map(c=>c.cohort)).size!==15)throw Error('Expected 30 distinct cases');
 for(const c of cases){
  if(c.synthetic!==true||c.horizonMonths!==24||!/^AN-R-[A-Z]+-00[12]$/.test(c.id)||cases.filter(x=>x.cohort===c.cohort).length!==2||!c.phenotype||!Number.isInteger(c.age)||!Array.isArray(c.events)||c.events[0]?.month!==0)throw Error('Invalid synthetic case');
  for(const [i,e] of c.events.entries())if(!Number.isInteger(e.month)||e.month<0||e.month>24||(i&&e.month<=c.events[i-1].month)||!['milestone','death'].includes(e.kind)||typeof e.text!=='string'||!e.text.trim()||(e.kind==='death'&&i!==c.events.length-1))throw Error('Invalid event chronology');
  const last=c.events.at(-1);if(c.terminalMonth===null?(last.month!==24||last.kind==='death'):(last.kind!=='death'||last.month!==c.terminalMonth))throw Error('Terminal event inconsistency');
 }
 return cases;
}
function dateAt(month){const d=new Date(Date.UTC(2026,10+month,1));const year=d.getUTCFullYear(),m=d.getUTCMonth();const day=Math.min(30,new Date(Date.UTC(year,m+1,0)).getUTCDate());return String(year)+'-'+String(m+1).padStart(2,'0')+'-'+String(day).padStart(2,'0');}
export function renderPairedCase(c){
 return {...c,events:c.events.map((e,i)=>({...e,date:dateAt(e.month),encounterId:c.id+'-E'+String(i+1).padStart(2,'0'),note:formatNote({synthetic:true,date:dateAt(e.month),chiefComplaint:e.kind==='death'?'Retrospective synthetic outcome record':i===0?'Initial disease assessment':'Longitudinal research milestone',hpi:'Synthetic ID '+c.id+'. Baseline age '+c.age+' years; sex '+c.sex+'. '+e.text,assessment:c.phenotype+'; fictional research scenario, not clinical adjudication.',plan:e.kind==='death'?'No subsequent clinical encounter; terminal event documented for simulated follow-up.':'Specialist review of the documented milestone; no actual clinical orders. Research hypotheses are not administered treatments.',coding:'No CPT, clinician time, or billing claim. '+c.provenance})}))};
}
export function pairedDispatch(command,p){
 if(p?.synthetic!==true||Object.keys(p).some(k=>!['synthetic','cases','patient'].includes(k)))throw Error('Synthetic paired-case payload required');
 const cases=validatePairedCases(p.cases);
 if(command==='//an research cases')return {synthetic:true,cases:cases.map(c=>({id:c.id,cohort:c.cohort,phenotype:c.phenotype,age:c.age,sex:c.sex,terminalMonth:c.terminalMonth}))};
 const c=cases.find(c=>c.id===p.patient);if(!c)throw Error('Unknown synthetic case');
 return renderPairedCase(c);
}
export const pairedCommands=['//an research cases','//an research case'];
