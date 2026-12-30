/* Mis discos: canciones que cada uno carga en su móvil. Se guardan en IndexedDB, fuera de la partida, y no salen del teléfono.
   También lee los MIDI que vengan de serie: una entrada en DISCOS (gramola.js) con `midi:'discos/nombre.mid'`.
   De serie solo pueden ir piezas de dominio público o con licencia que permita repartirlas: la app es pública. */
window.Discos=(()=>{
const TOPE=30e6;let base,lista=[];
const abreBase=()=>base??=new Promise((ok,no)=>{const r=indexedDB.open('sinblanca-discos',1);r.onupgradeneeded=()=>r.result.createObjectStore('d',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>{base=null;no(r.error)}});
const con=async(modo,f)=>{const b=await abreBase();return new Promise((ok,no)=>{const t=b.transaction('d',modo),r=f(t.objectStore('d'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)})};
// En memoria solo van los nombres; la canción se lee al ponerla
const carga=async()=>{try{lista=(await con('readonly',s=>s.getAll())).map(({id,n,c,t})=>({id,n,c,t})).sort((a,b)=>a.id<b.id?-1:1)}catch{lista=[]}return lista};
const esMidi=b=>b.length>13&&String.fromCharCode(b[0],b[1],b[2],b[3])==='MThd';
/* Lee un MIDI: devuelve {l:[[segundo, duración, nota, fuerza 0-1, instrumento o -1 si es percusión]…], fin} */
const midi=buf=>{const b=new Uint8Array(buf),d=new DataView(b.buffer,b.byteOffset,b.length);if(!esMidi(b))throw Error('formato');
 const nt=d.getUint16(10),di=d.getUint16(12),ev=[],te=[];let p=8+d.getUint32(4),orden=0;
 for(let k=0;k<nt&&p+8<=b.length;k++){const id=d.getUint32(p),n=d.getUint32(p+4);p+=8;const fin=Math.min(b.length,p+n);if(id!==0x4d54726b){p=fin;k--;continue}
  let t=0,st=0;const v=()=>{let x=0,c;do{c=b[p++];x=x*128+(c&127)}while(c&128&&p<fin);return x};
  while(p<fin){t+=v();if(b[p]&128)st=b[p++];
   if(st===255){const ty=b[p++],l=v();if(ty===0x51&&l===3)te.push([t,b[p]<<16|b[p+1]<<8|b[p+2]]);p+=l;st=0;if(ty===0x2f)break}
   else if(st===240||st===247){const l=v();p+=l;st=0}
   else if(st>=128&&st<240){const q=st>>4,a=b[p++],c=q===12||q===13?0:b[p++];if(q===8||q===9||q===12||q===11&&a===64)ev.push([t,orden++,q===9&&!c?8:q,st&15,a,c])}
   else throw Error('formato')}
  p=fin}
 // De pasos a segundos, siguiendo los cambios de velocidad
 te.sort((a,b)=>a[0]-b[0]);const smpte=di&0x8000,seg=[];let t0=0,s0=0,us=5e5;const por=()=>smpte?1/((256-(di>>8))*(di&255)):us/1e6/(di||480);seg.push([0,0,por()]);
 for(const[t,u]of te){s0+=(t-t0)*por();t0=t;us=u;seg.push([t,s0,por()])}
 ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let j=0;const l=[],prog=Array(16).fill(0),on=new Map(),pie=Array(16).fill(false),cola=Array.from({length:16},()=>[]);
 let s=0;const corta=(o)=>{o[1]=Math.max(.05,s-o[0])};
 for(const[t,,q,ch,a,c]of ev){while(j+1<seg.length&&seg[j+1][0]<=t)j++;s=seg[j][1]+(t-seg[j][0])*seg[j][2];const k=ch*128+a;
  if(q===12)prog[ch]=a;else if(q===11){pie[ch]=c>63;if(!pie[ch])cola[ch].splice(0).forEach(corta)}
  else{const v=on.get(k);if(v&&!(q===8&&pie[ch]&&ch!==9)){corta(v);on.delete(k)}else if(v){cola[ch].push(v);on.delete(k)}
   if(q===9){const o=[s,.3,a,c/127,ch===9?-1:prog[ch]];l.push(o);on.set(k,o)}}}
 for(const v of on.values())corta(v);cola.flat().forEach(corta);if(!l.length)throw Error('vacio');if(l.length>60000)throw Error('grande');
 const ini=l[0][0];for(const o of l)o[0]-=ini;return{l,fin:l.reduce((m,o)=>Math.max(m,o[0]+Math.min(o[1],6)),0)}};
// Comprueba un archivo antes de guardarlo
const prueba=async f=>{if(f.size>TOPE)throw Error('grande');const cab=new Uint8Array(await f.slice(0,16).arrayBuffer());if(esMidi(cab)){midi(await f.arrayBuffer());return'midi'}
 const u=URL.createObjectURL(f),a=new Audio();try{await new Promise((ok,no)=>{const r=setTimeout(()=>no(Error('formato')),8000);a.onloadedmetadata=()=>{clearTimeout(r);a.duration>0?ok():no(Error('formato'))};a.onerror=()=>{clearTimeout(r);no(Error('formato'))};a.preload='metadata';a.src=u})}finally{a.removeAttribute('src');URL.revokeObjectURL(u)}return'audio'};
const guarda=async(f,n,c,t)=>{const id='m:'+Date.now().toString(36);await con('readwrite',s=>s.put({id,n,c,t,d:f}));await carga();return id};
const quita=async id=>{await con('readwrite',s=>s.delete(id));await carga()};
const lee=async id=>{const x=await con('readonly',s=>s.get(id));if(!x)throw Error('falta');return x.t==='midi'?{midi:midi(await x.d.arrayBuffer())}:{audio:x.d}};
const serie=async u=>({midi:midi(await(await fetch(u)).arrayBuffer())});
return{carga,midi,prueba,guarda,quita,lee,serie,get lista(){return lista}}})();
