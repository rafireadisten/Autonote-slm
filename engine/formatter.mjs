export const VERSION = '0.1.0';
export const sections = [['chiefComplaint','Chief complaint'],['date','Date of visit'],['hpi','History of present illness'],['testing','Relevant testing data'],['ros','Review of systems'],['pe','Physical exam'],['assessment','Assessment and plan'],['plan','Plan'],['followup','Follow up orders/referrals'],['time','Time'],['coding','Risk/complexity/coding']];
export function formatDate(s) {
 const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
 if (!m || Number(m[1]) < 1900) throw new Error('Use a valid ISO visit date');
 const d = new Date(s+'T00:00:00Z');
 if (!Number.isFinite(+d) || d.toISOString().slice(0,10)!==s) throw new Error('Invalid date');
 return m[2]+'/'+m[3]+'/'+m[1].slice(2);
}
export function formatNote(note) {
 if (!note || typeof note !== 'object' || note.synthetic !== true) throw new Error('Synthetic cases only');
 return sections.map(([key,label])=>{
 let v=note[key];
 if(key==='date' && v) v=formatDate(v);
 if(Array.isArray(v)) v=v.join('\n');
 if(v!=null && typeof v!=='string') throw new Error('Invalid section: '+key);
 v=(v||'').trim().replace(/^\s*(?:[-*•]\s+|\d+\.\s+)/gm,'');
 if(key==='pe') v=v.toLowerCase();
 return label+'\n'+(v||'Not documented');
 }).join('\n\n')+'\n\nDraft — clinician review required\nry / AutoNote SLM '+VERSION;
}
