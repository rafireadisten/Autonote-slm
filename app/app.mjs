import {sections,formatNote} from '../engine/formatter.mjs';
const $=id=>document.getElementById(id);
for(const [key,title] of sections){const label=document.createElement('label');label.textContent=title;const field=document.createElement(key==='date'?'input':'textarea');if(key==='date')field.type='date';field.id=key;label.append(field);$('form').append(label);}
$('form').onsubmit=e=>e.preventDefault();
$('generate').onclick=()=>{try{const n={synthetic:true};for(const [key] of sections)n[key]=$(key).value;$('output').value=formatNote(n);$('status').textContent='Draft formatted.';}catch(e){$('output').value='';$('status').textContent=e.message;}};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('output').value);$('status').textContent='Copied.';}catch{$('status').textContent='Select and copy the output manually.';}};
