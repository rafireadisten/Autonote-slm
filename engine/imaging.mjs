import {formatDate,object,line,array,scalar} from './common.mjs';
export function formatImaging(studies){
 return array(studies,"imaging").map(s=>{
 object(s,"imaging study");const date=formatDate(s.date);const modality=line(s.modality,"modality").toUpperCase();if(!["XR","CT","MRI","US","ECHO","OTHER"].includes(modality))throw Error("Unsupported modality");
 const study=s.study===undefined?"":line(s.study,"study");const parts=[];
 if(modality==="ECHO"){
 const e=object(s.echo||{},"echo");
 for(const [key,label] of [["lvef","LVEF"],["diastolic","Diastolic"],["rv","RV"],["pap","PAP"],["effusion","Effusion"]])parts.push(label+" "+(e[key]===undefined?"not documented":scalar(e[key],key)));
 }else if(s.echo!==undefined)throw Error("Echo fields require ECHO modality");
 if(s.findings!==undefined)parts.push(line(s.findings,"findings"));
 if(!parts.length)throw Error("Imaging findings required");
 return {date:s.date,priority:2,text:date+" "+(modality==="ECHO"?"Echo":modality)+(study?" "+study:"")+": "+parts.join("; ")};
 });
}
