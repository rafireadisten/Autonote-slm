import {deterministicDraft} from './inference.mjs';
import {assessMDM,recordTime,renderMDM} from './em-coding.mjs';
import {formatTesting} from './testing.mjs';
export function dispatch(command,payload){
 if(typeof command!=='string'||payload?.synthetic!==true)throw Error('Synthetic input required');
 switch(command.trim().toLowerCase()){
 case '//an':case '//autonote':case '//an new case':case '//an print':return deterministicDraft(payload);
 case '//em':case '//emreview':case '//an mdm analyze':{const r=assessMDM(payload);return {...r,text:renderMDM(r)};}
 case '//em time':return recordTime(payload);
 case '//ocrlabs':return {text:formatTesting(payload.labs,[]),warning:'Structured transcription only; no OCR performed'};
 case '//ocrrads':case '//echo':case '//ocrprocedure':return {text:formatTesting([],payload.imaging),warning:'Structured transcription only; no OCR performed'};
 default:throw Error('Unsupported command');
 }
}
