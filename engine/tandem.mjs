// Generalized C1/C2/C3 logic only; never import historical patient data.
export const libraries=Object.freeze({
 C1:[{id:'preop',topics:['preoperative','anesthesia','procedure'],review:['Document procedure and anesthesia type','Record functional capacity and relevant prior reactions','Preserve specialist recommendations and outstanding evaluation']},{id:'neuro',topics:['neurology','mri','neurologic'],review:['Preserve symptom onset and attribution','Separate imaging findings from diagnostic conclusions']}],
 C2:[{id:'htn',topics:['hypertension','medication intolerance'],review:['Review documented home BP and medication tolerance']},{id:'ckd',topics:['ckd','nephrology'],review:['Review dated kidney function and specialist plan']},{id:'anticoagulation',topics:['pulmonary embolism','warfarin','inr'],review:['Reconcile documented anticoagulant and monitoring plan']},{id:'lipid',topics:['hyperlipidemia','adherence'],review:['Preserve patient preferences and documented adherence']}],
 C3:[{id:'hospital',topics:['hospitalization','discharge'],review:['Separate hospital course, current symptoms and follow-up']},{id:'rhythm',topics:['atrial fibrillation','bradycardia','ablation','cardioversion','pacemaker'],review:['Preserve rhythm history, procedural status and specialist decisions']},{id:'family',topics:['family report'],review:['Label information reported by family']}]
});
const statuses=['active','historical','resolved','incidental','unresolved'];
const priorities=['acute','post-hospital','procedure','high-risk chronic','routine'];
export function organizeProblems(problems=[]){
 if(!Array.isArray(problems))throw Error('Problems must be an array');
 const seen=new Set();
 return problems.map(p=>{
 if(!p||typeof p.id!=='string'||!p.id.trim()||seen.has(p.id)||typeof p.label!=='string'||!p.label.trim()||!statuses.includes(p.status)||!priorities.includes(p.priority)||!['PCP','specialist','shared','unknown'].includes(p.owner)||typeof p.source!=='string'||!p.source.trim())throw Error('Invalid or duplicate problem');
 seen.add(p.id);return {...p};
 }).sort((a,b)=>priorities.indexOf(a.priority)-priorities.indexOf(b.priority));
}
export function reviewTopics(problems=[]){
 const p=organizeProblems(problems);return p.flatMap(problem=>Object.entries(libraries).flatMap(([library,rules])=>rules.filter(r=>r.topics.some(t=>problem.label.toLowerCase().includes(t))).map(r=>({problemId:problem.id,library,rule:r.id,review:[...r.review]}))));
}
