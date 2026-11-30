// Synthetic-only cryptographic prototype. Caller manages key; no persistence.
const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
const aad=enc.encode('autonote-slm:synthetic:v1');
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
function unhex(s,max){if(typeof s!=='string'||s.length%2||s.length>max*2||!/^[0-9a-f]*$/i.test(s))throw Error('Invalid envelope');return Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16));}
function provider(c){if(!c?.subtle||!c?.getRandomValues)throw Error('Web Crypto unavailable');return c;}
function keyBytes(key){if(!(key instanceof Uint8Array)||key.length!==32)throw Error('Supply a 32-byte AES key');return key;}
export async function sealSynthetic(value,key,cryptoProvider=globalThis.crypto){
 if(value?.synthetic!==true)throw Error('Synthetic data only');
 const c=provider(cryptoProvider),iv=c.getRandomValues(new Uint8Array(12)),plain=enc.encode(JSON.stringify(value));
 if(plain.length>1000000)throw Error('Payload too large');
 const k=await c.subtle.importKey('raw',keyBytes(key),'AES-GCM',false,['encrypt']);
 const cipher=await c.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},k,plain);
 return {version:1,algorithm:'AES-256-GCM',iv:hex(iv),ciphertext:hex(cipher)};
}
export async function openSynthetic(envelope,key,cryptoProvider=globalThis.crypto){
 if(!envelope||envelope.version!==1||envelope.algorithm!=='AES-256-GCM')throw Error('Unsupported envelope');
 const c=provider(cryptoProvider),iv=unhex(envelope.iv,12),cipher=unhex(envelope.ciphertext,1000016);
 if(iv.length!==12||cipher.length<16)throw Error('Invalid envelope');
 const k=await c.subtle.importKey('raw',keyBytes(key),'AES-GCM',false,['decrypt']);
 const value=JSON.parse(dec.decode(await c.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},k,cipher)));
 if(value?.synthetic!==true)throw Error('Invalid synthetic payload');return value;
}
// Optional legacy obfuscation only; never key material or encryption.
export function frameShift(text,reverse=false){if(typeof text!=='string')throw Error('Text required');return text.replace(/[A-Za-z]/g,c=>{const base=c<='Z'?65:97;return String.fromCharCode(base+(c.charCodeAt(0)-base+(reverse?9:17))%26);});}
export function intronicPack(text){if(typeof text!=='string')throw Error('Text required');const blocks=[];for(let i=0;i<text.length;i+=128){blocks.push({kind:'payload',index:i/128,text:text.slice(i,i+128)},{kind:'filler',text:'Synthetic research summary: study design informs interpretation.'});}return blocks;}
export function intronicUnpack(blocks){if(!Array.isArray(blocks))throw Error('Blocks required');let result='',i=0;for(const b of blocks){if(b?.kind==='filler')continue;if(b?.kind!=='payload'||b.index!==i++||typeof b.text!=='string')throw Error('Invalid payload sequence');result+=b.text;}return result;}
