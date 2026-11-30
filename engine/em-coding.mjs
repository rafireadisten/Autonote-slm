const levels=['straightforward','low','moderate','high'];
const codes={new:['99202','99203','99204','99205'],established:['99212','99213','99214','99215']};
export function assessMDM(input){
 if(!input||input.synthetic!==true||!Object.hasOwn(codes,input.patientType))throw Error('Synthetic office visit and patient type required');
 const dimensions=['problems','data','risk'];const elements={};
 for(const key of dimensions){const e=input[key];if(!e||!levels.includes(e.level)||typeof e.evidence!=='string'||!e.evidence.trim()||e.attested!==true)return {status:'insufficient',missing:key,requiresReview:true};elements[key]={level:e.level,evidence:e.evidence};}
 const rank=dimensions.map(k=>levels.indexOf(elements[k].level)).sort((a,b)=>b-a)[1];
 return {status:'candidate',level:levels[rank],cpt:codes[input.patientType][rank],elements,requiresReview:true,basis:'MDM; clinician-classified elements; two of three',note:'Verify medical necessity, current CPT and payer rules. Not a billing authorization.'};
}
export function renderMDM(r){
 if(r.status!=='candidate')return 'MDM not established: '+r.missing+' evidence or attestation missing.';
 return ['MDM '+r.level+'; candidate CPT '+r.cpt,...Object.entries(r.elements).map(([k,v])=>k+': '+v.level+' — '+v.evidence),r.note].join('\n');
}
export function recordTime(input){
 if(input?.synthetic!==true||input.attested!==true||!Number.isInteger(input.minutes)||input.minutes<0||typeof input.evidence!=='string'||!input.evidence.trim())return {status:'insufficient',requiresReview:true};
 return {status:'documented',basis:'time',minutes:input.minutes,evidence:input.evidence,requiresReview:true,note:'Time-based CPT selection not implemented; verify current code-year rules.'};
}
