import {formatLabs} from './laboratory.mjs';
import {formatImaging} from './imaging.mjs';
export function formatTesting(labs,imaging){return [...formatLabs(labs),...formatImaging(imaging)].sort((a,b)=>b.date.localeCompare(a.date)||a.priority-b.priority).map(x=>x.text).join("\n");}
