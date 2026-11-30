import {formatNote} from './formatter.mjs';
export function exportDraft(note){return {mediaType:'text/plain',status:'preliminary',synthetic:true,text:formatNote(note)};}
export function exportDocumentReference(note){
 const {text}=exportDraft(note);const bytes=new TextEncoder().encode(text);let binary='';for(const b of bytes)binary+=String.fromCharCode(b);
 return {resourceType:'DocumentReference',status:'current',docStatus:'preliminary',meta:{tag:[{system:'urn:autonote:environment',code:'synthetic'}]},content:[{attachment:{contentType:'text/plain',data:btoa(binary),title:'Synthetic AutoNote draft'}}]};
}
// Local R4-shaped draft; not validated against any receiving EHR profile.
