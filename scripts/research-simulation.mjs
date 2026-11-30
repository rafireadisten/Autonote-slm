import {readFile} from 'node:fs/promises';
import {loadResearchCatalog} from '../engine/research-simulation.mjs';
import {dispatch} from '../engine/commands.mjs';
const catalog=await loadResearchCatalog(url=>readFile(url,'utf8'));
const payload={synthetic:true,catalog};
const cohort=process.argv[2];
const mode=process.argv[3]||'simulate';
const result=cohort?dispatch(mode==='targets'?'//AN TARGETS':'//AN SIMULATE',{...payload,cohort}):dispatch('//AN RESEARCH BATCH',payload);
console.log(JSON.stringify(result,null,2));
