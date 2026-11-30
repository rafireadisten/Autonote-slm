import {dispatch} from '../engine/commands.mjs';
import {reviewDraft,createCaseRegistry} from '../engine/review.mjs';
import {exportDocumentReference} from '../engine/interoperability.mjs';
const registry=createCaseRegistry();
export function attachFoundation(readNote){
 const root=document.createElement('section');const title=document.createElement('h2');title.textContent='Synthetic development tools v0.6';root.append(title);
 const out=document.createElement('pre');out.style.whiteSpace='pre-wrap';
 function action(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{try{out.textContent=JSON.stringify(fn(),null,2);}catch(e){out.textContent=e.message;}};root.append(b);}
 action('Review draft',()=>reviewDraft(readNote()));
 action('Run //AN',()=>dispatch('//AN',readNote()));
 action('Export preliminary FHIR JSON',()=>exportDocumentReference(readNote()));
 action('Save synthetic revision',()=>({revision:registry.save('SYN-DEMO',readNote())}));
 action('Pull synthetic revision',()=>registry.pull('SYN-DEMO'));
 const mdm=document.createElement('textarea');mdm.placeholder='MDM JSON: patientType, problems, data, risk; each element needs level, evidence, attested';root.append(mdm);
 action('Run //EM',()=>dispatch('//EM',{...JSON.parse(mdm.value),synthetic:true}));
 root.append(out);document.body.append(root);
}
