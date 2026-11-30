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
 const mdm=document.createElement('textarea');mdm.placeholder='Office/outpatient MDM only: patientType, problems, data, risk; each element needs level, evidence, attested';root.append(mdm);
 action('Load synthetic office MDM example',()=>{mdm.value=JSON.stringify({patientType:'established',problems:{level:'moderate',evidence:'Synthetic chronic illness with exacerbation',attested:true},data:{level:'low',evidence:'Synthetic clinician-classified data',attested:true},risk:{level:'moderate',evidence:'Synthetic prescription drug management',attested:true}},null,2);return {status:'example loaded',warning:'Clinician classification required; office/outpatient only'};});
 action('Run //EM (office/outpatient only)',()=>dispatch('//EM',{...JSON.parse(mdm.value),synthetic:true}));
 root.append(out);document.body.append(root);
}
