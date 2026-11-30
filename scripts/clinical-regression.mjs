import {readFile} from 'node:fs/promises';
import {loadCorpus} from '../engine/clinical-commands.mjs';
import {dispatch} from '../engine/commands.mjs';
try{
 const corpus=await loadCorpus(url=>readFile(url,'utf8'));
 const report=dispatch('//AN REGRESSION',{synthetic:true,corpus});
 console.log(JSON.stringify(report,null,2));
 if(report.status!=='pass')process.exitCode=1;
}catch(e){console.error(e);process.exitCode=1;}
