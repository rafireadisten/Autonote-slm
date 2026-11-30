import {dispatch} from '../engine/commands.mjs';
import {manifest} from '../engine/clinical-regression.mjs';
import {loadCorpus,metricsFor} from '../engine/clinical-commands.mjs';
export function attachClinicalRegression(){
 const root=document.createElement('section');root.id='clinical-regression';
 const add=(tag,text)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;root.append(el);return el;};
 add('h2','Clinical regression laboratory (synthetic only)');
 add('p','Fixed 66-encounter dataset. Audit source anchors, dates, selected trends and exact citations. Not a clinical decision or billing system.');
 const select=(label,options)=>{const l=add('label',label);const s=document.createElement('select');for(const [value,text] of options){const o=document.createElement('option');o.value=value;o.textContent=text;s.append(o);}l.append(s);return s;};
 const patient=select('Synthetic patient',Object.keys(manifest).map(x=>[x,x]));
 const cutoff=select('As-of encounter (sequence, not result-report time)',[]);
 const metric=select('Supported trend',[]);
 function refresh(){cutoff.replaceChildren();metric.replaceChildren();manifest[patient.value].split(' ').forEach((d,i)=>{const o=document.createElement('option');o.value=patient.value+'-E'+String(i+1).padStart(2,'0');o.textContent=o.value+' | '+d;cutoff.append(o);});cutoff.selectedIndex=cutoff.options.length-1;for(const m of metricsFor(patient.value)){const o=document.createElement('option');o.value=m;o.textContent=m;metric.append(o);}}
 patient.onchange=refresh;refresh();
 const label=add('label','Optional source claims JSON (synthetic only)');
 const claims=document.createElement('textarea');claims.placeholder='[{"encounterId":"AN-SYN-CARD-001-E01","section":"Relevant testing data","quote":"LVEF 40%"}]';label.append(claims);
 const status=add('p');status.setAttribute('role','status');
 const out=document.createElement('pre');out.style.whiteSpace='pre-wrap';out.style.overflowWrap='anywhere';
 let pending=false;
 async function action(command){
  if(pending)return;pending=true;status.textContent='Running '+command;out.textContent='';
  try{const payload={synthetic:true,patient:patient.value,through:cutoff.value,metric:metric.value};
   if(command!=='//AN FRAMEWORK')payload.corpus=await loadCorpus(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Synthetic file unavailable: '+url.pathname);return r.text();});
   if(command==='//AN EVIDENCE')payload.claims=JSON.parse(claims.value);
   const r=dispatch(command,payload);out.textContent=JSON.stringify(r,null,2);status.textContent=r.status?command+' — '+r.status:command+' complete';
  }catch(e){status.textContent='Error';out.textContent=e.message;}finally{pending=false;}
 }
 for(const [label,cmd] of [['Run clinical regression','//AN REGRESSION'],['Show as-of timeline','//AN LONG'],['Show trend','//AN TREND'],['Verify source claims','//AN EVIDENCE'],['Show coding / command framework','//AN FRAMEWORK']]){const b=add('button',label);b.type='button';b.onclick=()=>action(cmd);}
 root.append(out);document.body.append(root);
}
