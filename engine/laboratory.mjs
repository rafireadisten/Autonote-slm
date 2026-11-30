import {formatDate,object,line,array,scalar} from './common.mjs';
export function labName(v){const n=line(v,"lab name");const aliases={"hba1c":"A1c","hemoglobin a1c":"A1c","a1c":"A1c","folate":"Folate (B9)","vitamin b9":"Folate (B9)","folic acid":"Folate (B9)","leukocyte esterase":"LE","epithelial cells":"Epithelial cells","rbc":"RBC","blood":"Blood","protein":"Protein","nitrite":"Nitrite","le":"LE"};return Object.hasOwn(aliases,n.toLowerCase())?aliases[n.toLowerCase()]:n;}

export function formatResult(r){
 object(r,"lab result");const name=labName(r.name),value=scalar(r.value,"lab value"),unit=r.unit===undefined?"":line(r.unit,"unit");let flag=r.flag;
 if(flag!==undefined&&!["H","L","N"].includes(flag))throw Error("Invalid lab flag");
 if(r.reference!==undefined){
 const ref=object(r.reference,"reference interval");const {low,high}=ref;
 if(typeof low!=="number"||typeof high!=="number"||!Number.isFinite(low)||!Number.isFinite(high)||low>high)throw Error("Invalid reference interval");
 if(typeof r.value==="number"){const derived=r.value<low?"L":r.value>high?"H":"N";if(flag!==undefined&&flag!==derived)throw Error("Reported flag conflicts with supplied interval: "+name);flag=derived;}
 }
 return name+" "+value+(unit?" "+unit:"")+(flag?" "+flag:"");
}

export function formatLabs(panels){
 return array(panels,"labs").map(p=>{
 object(p,"lab panel");formatDate(p.date);const panel=line(p.panel,"panel");const results=array(p.results,"results");if(!results.length)throw Error("Empty lab panel");
 const rank=n=>/^(a1c|total cholesterol|cholesterol|ldl|ldl-c|hdl|hdl-c|triglycerides|non-hdl)$/i.test(n)?0:1;
 const ordered=[...results].sort((a,b)=>rank(labName(a.name))-rank(labName(b.name))||Number(labName(b.name)==="A1c")-Number(labName(a.name)==="A1c"));
 const entries=ordered.map(formatResult);
 if(/^(ua|urinalysis)$/i.test(panel)){const names=new Set(results.map(r=>labName(r.name).toLowerCase()));for(const n of ["Blood","Protein","Nitrite","LE","RBC","Epithelial cells"])if(!names.has(n.toLowerCase()))entries.push(n+" not documented");}
 const priority=ordered.some(r=>rank(labName(r.name))===0)?0:1;
 return {date:p.date,priority,text:formatDate(p.date)+" "+panel+": "+entries.join("; ")};
 });
}
