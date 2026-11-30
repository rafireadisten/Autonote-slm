export function formatDate(s){
 if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s)||+s.slice(0,4)<1900)throw Error("Invalid ISO date");
 const d=new Date(s+"T00:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)throw Error("Invalid ISO date");
 return s.slice(5,7)+"/"+s.slice(8,10)+"/"+s.slice(2,4);
}

export function object(v,label){if(!v||typeof v!=="object"||Array.isArray(v))throw Error("Invalid "+label);return v;}

export function line(v,label){if(typeof v!=="string"||!v.trim()||/[\r\n]/.test(v))throw Error("Invalid "+label);return v.trim();}

export function array(v,label){if(v===undefined)return [];if(!Array.isArray(v))throw Error("Invalid "+label);return v;}

export function scalar(v,label){if(typeof v==="number"&&Number.isFinite(v))return String(v);return line(v,label);}
