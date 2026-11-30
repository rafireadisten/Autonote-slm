import {sections,formatNote} from '../engine/formatter.mjs';
import {attachFoundation} from './foundation.mjs';
import {attachClinicalRegression} from './clinical-regression.mjs';
import {attachResearchSimulation} from './research-simulation.mjs';
const $=id=>document.getElementById(id);
for(const [key,title] of sections){const label=document.createElement('label');label.textContent=title;const field=document.createElement(key==='date'?'input':'textarea');if(key==='date')field.type='date';field.id=key;label.append(field);$('form').append(label);}
$('form').onsubmit=e=>e.preventDefault();
const structured=document.createElement('textarea');structured.id='structured';structured.placeholder='{"labs":[],"imaging":[],"diagnoses":[]}';const label=document.createElement('label');label.textContent='Structured synthetic data (JSON; optional labs, imaging, diagnoses, problems)';label.append(structured);$('form').append(label);
const load=document.createElement('button');load.type='button';load.textContent='Load synthetic example';$('form').before(load);
load.onclick=async()=>{try{const response=await fetch('./cases/synthetic/structured.json');if(!response.ok)throw Error('Example unavailable');const n=await response.json();for(const [key] of sections)$(key).value=Array.isArray(n[key])?n[key].join('\n'):n[key]||'';structured.value=JSON.stringify({labs:n.labs,imaging:n.imaging,diagnoses:n.diagnoses},null,2);$('output').value='';$('status').textContent='Synthetic example loaded.';}catch(e){$('status').textContent=e.message;}};
function readNote(){const n={synthetic:true};for(const [key] of sections)n[key]=$(key).value;if(structured.value.trim()){const parsed=JSON.parse(structured.value);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||Object.keys(parsed).some(k=>!['labs','imaging','diagnoses','problems'].includes(k)))throw Error('Only labs, imaging, diagnoses and problems keys are accepted');Object.assign(n,parsed);}return n;}
attachFoundation(readNote);
attachClinicalRegression();
attachResearchSimulation();
$('generate').onclick=()=>{try{const n=readNote();$('output').value=formatNote(n);$('status').textContent='Draft formatted.';}catch(e){$('output').value='';$('status').textContent=e.message;}};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('output').value);$('status').textContent='Copied.';}catch{$('status').textContent='Select and copy the output manually.';}};
