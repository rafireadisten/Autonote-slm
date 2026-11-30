import {dispatch} from '../engine/commands.mjs';
import {loadResearchCatalog,trajectories} from '../engine/research-simulation.mjs';
import {loadPairedCases} from '../engine/paired-research.mjs';
export async function attachResearchSimulation(){
 const root=document.createElement('section');root.id='research-simulation';document.body.append(root);
 const add=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;root.append(e);return e;};
 add('h2','Research simulation laboratory — synthetic only');
 add('p','15 disease cohorts. Generates illustrative longitudinal cases and prospective research questions. Not a predictor or treatment recommendation system.');
 const status=add('p');status.setAttribute('role','status');
 try{
  const catalog=await loadResearchCatalog(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Catalog unavailable');return r.text();});
  const select=(title,items)=>{const l=add('label',title),s=document.createElement('select');for(const [v,t] of items){const o=document.createElement('option');o.value=v;o.textContent=t;s.append(o);}l.append(s);return s;};
  const cohort=select('Disease cohort',catalog.map(c=>[c.id,c.title]));
  const trajectory=select('Illustrative trajectory (not predicted response)',trajectories.map(x=>[x,x]));
  const label=add('label','Random seed (reproducibility)');const seed=document.createElement('input');seed.type='number';seed.min='0';seed.max='4294967295';seed.value='20261130';label.append(seed);
  const output=document.createElement('textarea');output.readOnly=true;output.rows=20;
  const action=(text,command,showNotes=false)=>{const b=add('button',text);b.type='button';b.onclick=()=>{try{if(!seed.value.trim())throw Error('Enter seed');const r=dispatch(command,{synthetic:true,catalog,cohort:cohort.value,trajectory:trajectory.value,seed:Number(seed.value)});output.value=showNotes?r.events.map(e=>e.id+' | '+e.setting+'\n'+e.note).join('\n\n'+ '='.repeat(48)+'\n\n'):JSON.stringify(r,null,2);status.textContent='Synthetic output generated.';}catch(e){output.value='';status.textContent=e.message;}};};
  action('Generate longitudinal AN SLM notes','//AN SIMULATE',true);action('Generate structured case','//AN SIMULATE');action('Show prospective targets','//AN TARGETS');action('Show cohort registry','//AN RESEARCH');root.append(output);
  const cases=await loadPairedCases(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Paired cases unavailable');return r.text();});
  add('h3','Paired authored cases — 24 months');
  const paired=select('Patient',cases.map(c=>[c.id,c.id+' — '+c.phenotype]));
  const pairOut=add('textarea');pairOut.readOnly=true;pairOut.rows=18;
  const pairButton=add('button','Generate paired-case AN SLM notes');pairButton.type='button';
  pairButton.onclick=()=>{try{const r=dispatch('//AN RESEARCH CASE',{synthetic:true,cases,patient:paired.value});pairOut.value=r.events.map(e=>e.encounterId+' | '+e.date+'\n'+e.note).join('\n\n');}catch(e){pairOut.value=e.message;}};
  status.textContent='Ready. No real patient data.';
 }catch(e){status.textContent=e.message;}
}
