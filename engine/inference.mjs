import {formatNote} from './formatter.mjs';
import {organizeProblems,reviewTopics} from './tandem.mjs';
export function deterministicDraft(note){
 if(note?.synthetic!==true)throw Error('Synthetic input required');
 const problems=organizeProblems(note.problems||[]);
 return {draft:formatNote(note),problems,review:reviewTopics(problems),mode:'deterministic',requiresReview:true};
}
export async function proposeEntities(sources,adapter){
 if(!Array.isArray(sources)||!sources.length||sources.some(s=>!s||s.synthetic!==true||typeof s.id!=='string'||!s.id||typeof s.text!=='string')||new Set(sources.map(s=>s.id)).size!==sources.length)throw Error('Unique synthetic sources required');
 if(typeof adapter!=='function')throw Error('No inference adapter configured');
 const result=await adapter({task:'Extract verbatim clinical evidence; return array of {sourceId,quote,label}; no undocumented findings',sources:structuredClone(sources)});
 if(!Array.isArray(result))throw Error('Invalid model response');
 return result.map(e=>{const source=sources.find(s=>s.id===e?.sourceId);if(!source||typeof e.quote!=='string'||!e.quote.trim()||!source.text.includes(e.quote)||typeof e.label!=='string'||!e.label.trim())throw Error('Unverified evidence span');return {sourceId:e.sourceId,quote:e.quote,label:e.label,requiresReview:true};});
}
