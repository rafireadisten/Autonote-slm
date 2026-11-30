import {formatNote,VERSION} from './formatter.mjs';
export function reviewDraft(note){
 const text=formatNote(note);const warnings=[];
 for(const k of ['chiefComplaint','date','hpi','ros','pe','plan'])if(!note[k]||Array.isArray(note[k])&&!note[k].length)warnings.push(k+' not documented');
 if(!note.assessment&&!note.diagnoses?.length)warnings.push('assessment not documented');
 if(!note.coding)warnings.push('coding not documented');
 return {text,warnings,version:VERSION,status:'draft',requiresClinicianReview:true,synthetic:true};
}
export function createCaseRegistry(){
 const records=new Map();
 return {save(id,note){if(typeof id!=='string'||!/^SYN-[A-Z0-9-]{1,40}$/.test(id)||note?.synthetic!==true)throw Error('Opaque synthetic ID required');const snapshot=structuredClone(note);formatNote(snapshot);const history=records.get(id)||[];history.push(snapshot);records.set(id,history);return history.length;},pull(id,revision){const history=records.get(id);if(!history)return null;const n=revision===undefined?history.length:revision;if(!Number.isInteger(n)||n<1||n>history.length)return null;return structuredClone(history[n-1]);}};
}
