import {readFile} from 'node:fs/promises';
import {loadPairedCases,renderPairedCase} from '../engine/paired-research.mjs';
const cases=await loadPairedCases(url=>readFile(url,'utf8'));
const selected=process.argv[2]?cases.filter(c=>c.id===process.argv[2]):cases;
if(!selected.length)throw Error('Unknown case');
console.log(JSON.stringify(selected.map(renderPairedCase),null,2));
