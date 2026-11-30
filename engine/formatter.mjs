import {formatDate,object,line,array} from './common.mjs';
import {formatTesting} from './testing.mjs';
export {formatDate};
export const VERSION="0.2.0";
export const sections=[["chiefComplaint","Chief complaint"],["date","Date of visit"],["hpi","History of present illness"],["testing","Relevant testing data"],["ros","Review of systems"],["pe","Physical exam"],["assessment","Assessment and plan"],["plan","Plan"],["followup","Follow up orders/referrals"],["time","Time"],["coding","Risk/complexity/coding"]];
export function textSection(v,key){if(v===undefined||v===null)return "";if(Array.isArray(v)){if(v.some(x=>typeof x!=="string"))throw Error("Invalid section: "+key);v=v.join("\n");}if(typeof v!=="string")throw Error("Invalid section: "+key);return v.trim().replace(/^[ \t]*[-*•][ \t]+/gm,"");}

export function formatAssessments(items){return array(items,"diagnoses").map(d=>{object(d,"diagnosis");const name=line(d.name,"diagnosis"),code=line(d.icd10,"ICD-10").toUpperCase();if(!/^[A-Z][0-9][A-Z0-9](?:\.[A-Z0-9]{1,4})?$/.test(code))throw Error("Invalid ICD-10 syntax: "+code);return name+" "+code;}).join("\n");}

export function formatNote(note){
 object(note,"note");if(note.synthetic!==true)throw Error("Synthetic cases only");
 const testing=formatTesting(note.labs,note.imaging),diagnoses=formatAssessments(note.diagnoses);
 return sections.map(([key,label])=>{
 let v=note[key];if(key==="date"&&v)v=formatDate(v);
 v=textSection(v,key);
 if(key==="testing")v=[testing,v].filter(Boolean).join("\n");
 if(key==="assessment"){if(diagnoses&&v)throw Error("Use structured diagnoses or free-text assessment, not both");v=diagnoses||v;}
 if(key==="assessment"||key==="plan")v=v.replace(/^[ \t]*\d+\.[ \t]+/gm,"");
 if(key==="plan"){const lines=v.split("\n");const follow=lines.filter(x=>/^follow up family medicine office$/i.test(x.trim()));if(follow.length)v=[...lines.filter(x=>!/^follow up family medicine office$/i.test(x.trim())),"Follow up Family Medicine Office"].filter(Boolean).join("\n");}
 if(key==="pe")v=v.toLowerCase();
 return label+"\n"+(v||"Not documented");
 }).join("\n\n")+"\n\nDraft — clinician review required\nry / AutoNote SLM "+VERSION;
}
